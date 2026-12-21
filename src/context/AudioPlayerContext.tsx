'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { AUDIO_TRACKS, type AudioTrack } from '@/data/audioCatalog';
import { studioSound } from '@/utils/studioSound';

const MAX_BLOB_CACHE = 4;

interface AudioPlayerContextValue {
  tracks: AudioTrack[];
  activeTrack: AudioTrack;
  activeIndex: number;
  isPlaying: boolean;
  isBuffering: boolean;
  currentTime: number;
  duration: number;
  isMuted: boolean;
  progress: number;
  analyserRef: MutableRefObject<AnalyserNode | null>;
  playTrack: (track: AudioTrack) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (seconds: number) => void;
  toggleMute: () => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

export function AudioPlayerProvider({ children }: { children: ReactNode }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const blobCacheRef = useRef<Map<string, string>>(new Map());
  const loadedSrcRef = useRef<string | null>(null);
  const pendingSeekRef = useRef<number | null>(null);
  const fetchAbortRef = useRef<AbortController | null>(null);

  const activeTrack = AUDIO_TRACKS[activeIndex] ?? AUDIO_TRACKS[0];

  const ensureWebAudio = useCallback(() => {
    if (typeof window === 'undefined' || !audioRef.current) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.8;
        const source = ctx.createMediaElementSource(audioRef.current);
        source.connect(analyser);
        analyser.connect(ctx.destination);
        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        sourceNodeRef.current = source;
      }
      if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
        audioCtxRef.current.resume().catch(() => {});
      }
    } catch {
      // Graceful fallback if Web Audio graph is unavailable
    }
  }, []);

  // Synchronously unlock audio gesture on iOS/mobile Safari before async fetch
  const primeUserGesture = useCallback(() => {
    ensureWebAudio();
    const audio = audioRef.current;
    if (audio && !audio.src) {
      audio.load();
    }
  }, [ensureWebAudio]);

  // Load full MP3 into an LRU-capped in-memory Blob URL so playback never cuts off mid-stream
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!isPlaying) {
      audio.pause();
      return;
    }

    let cancelled = false;
    ensureWebAudio();

    const startPlayback = async () => {
      const targetSrc = activeTrack.src;

      if (loadedSrcRef.current === targetSrc && audio.src) {
        try {
          await audio.play();
        } catch {
          loadedSrcRef.current = null;
          if (!cancelled) setIsPlaying(false);
        }
        return;
      }

      const cache = blobCacheRef.current;
      let objectUrl = cache.get(targetSrc);
      if (objectUrl) {
        // Refresh LRU order
        cache.delete(targetSrc);
        cache.set(targetSrc, objectUrl);
      } else {
        fetchAbortRef.current?.abort();
        const controller = new AbortController();
        fetchAbortRef.current = controller;
        setIsBuffering(true);

        try {
          const response = await fetch(targetSrc, { signal: controller.signal });
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          const blob = await response.blob();
          if (cancelled) return;
          objectUrl = URL.createObjectURL(blob);
          if (cache.size >= MAX_BLOB_CACHE) {
            const oldestKey = cache.keys().next().value;
            if (oldestKey) {
              const oldestUrl = cache.get(oldestKey);
              cache.delete(oldestKey);
              if (oldestUrl && oldestUrl.startsWith('blob:')) {
                URL.revokeObjectURL(oldestUrl);
              }
            }
          }
          cache.set(targetSrc, objectUrl);
        } catch (err) {
          if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) {
            return;
          }
          objectUrl = targetSrc;
        } finally {
          if (!cancelled) setIsBuffering(false);
        }
      }

      if (cancelled) return;
      audio.src = objectUrl;
      audio.load();
      try {
        await audio.play();
        loadedSrcRef.current = targetSrc;
      } catch {
        loadedSrcRef.current = null;
        if (!cancelled) setIsPlaying(false);
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, [isPlaying, activeTrack.id, activeTrack.src, ensureWebAudio]);

  useEffect(() => {
    const cache = blobCacheRef.current;
    return () => {
      fetchAbortRef.current?.abort();
      cache.forEach((url) => {
        if (url.startsWith('blob:')) {
          URL.revokeObjectURL(url);
        }
      });
      cache.clear();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playTrack = useCallback(
    (track: AudioTrack) => {
      primeUserGesture();
      const idx = AUDIO_TRACKS.findIndex((t) => t.id === track.id);
      if (idx === -1) return;
      if (idx === activeIndex) {
        setIsPlaying((prev) => {
          const next = !prev;
          if (next) {
            studioSound.playHarmonicChord();
          } else {
            studioSound.playClick();
          }
          return next;
        });
      } else {
        pendingSeekRef.current = null;
        setActiveIndex(idx);
        setCurrentTime(0);
        setDuration(0);
        setIsPlaying(true);
        studioSound.playHarmonicChord();
      }
    },
    [activeIndex, primeUserGesture]
  );

  const togglePlay = useCallback(() => {
    primeUserGesture();
    setIsPlaying((prev) => !prev);
  }, [primeUserGesture]);

  const nextTrack = useCallback(() => {
    primeUserGesture();
    pendingSeekRef.current = null;
    setActiveIndex((prev) => (prev + 1) % AUDIO_TRACKS.length);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
  }, [primeUserGesture]);

  const prevTrack = useCallback(() => {
    primeUserGesture();
    if (audioRef.current && audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0;
      setCurrentTime(0);
      return;
    }
    pendingSeekRef.current = null;
    setActiveIndex((prev) => (prev - 1 + AUDIO_TRACKS.length) % AUDIO_TRACKS.length);
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(true);
  }, [primeUserGesture]);

  const seek = useCallback((seconds: number) => {
    if (!Number.isFinite(seconds)) return;
    if (audioRef.current && audioRef.current.readyState >= 1) {
      audioRef.current.currentTime = seconds;
      pendingSeekRef.current = null;
    } else {
      pendingSeekRef.current = seconds;
    }
    setCurrentTime(seconds);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
      }
      return next;
    });
  }, []);

  // Sync Media Session API for OS/lockscreen/headphone controls
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: activeTrack.title,
        artist: activeTrack.artists,
        album: 'Blue Beat Productions',
        artwork: [{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
      });
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', () => {
        primeUserGesture();
        setIsPlaying(true);
      });
      navigator.mediaSession.setActionHandler('pause', () => setIsPlaying(false));
      navigator.mediaSession.setActionHandler('previoustrack', prevTrack);
      navigator.mediaSession.setActionHandler('nexttrack', nextTrack);
    } catch {
      // Ignore on unsupported browsers
    }
  }, [activeTrack, isPlaying, nextTrack, prevTrack, primeUserGesture]);

  const handleLoadedMetadata = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (pendingSeekRef.current !== null && Number.isFinite(pendingSeekRef.current)) {
      audio.currentTime = pendingSeekRef.current;
      pendingSeekRef.current = null;
    }
    setCurrentTime(audio.currentTime);
    setDuration(audio.duration || 0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setDuration(audioRef.current.duration || 0);
    }
  };

  const progress = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  const value = useMemo<AudioPlayerContextValue>(
    () => ({
      tracks: AUDIO_TRACKS,
      activeTrack,
      activeIndex,
      isPlaying,
      isBuffering,
      currentTime,
      duration,
      isMuted,
      progress,
      analyserRef,
      playTrack,
      togglePlay,
      nextTrack,
      prevTrack,
      seek,
      toggleMute,
    }),
    [
      activeTrack,
      activeIndex,
      isPlaying,
      isBuffering,
      currentTime,
      duration,
      isMuted,
      progress,
      playTrack,
      togglePlay,
      nextTrack,
      prevTrack,
      seek,
      toggleMute,
    ]
  );

  return (
    <AudioPlayerContext.Provider value={value}>
      <audio
        ref={audioRef}
        preload="auto"
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => {
          pendingSeekRef.current = null;
          setActiveIndex((prev) => (prev + 1) % AUDIO_TRACKS.length);
          setCurrentTime(0);
          setDuration(0);
          setIsPlaying(true);
        }}
        onError={() => {
          loadedSrcRef.current = null;
          setIsBuffering(false);
          setIsPlaying(false);
        }}
      />
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used inside AudioPlayerProvider');
  }
  return ctx;
}
