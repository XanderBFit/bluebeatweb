export interface VideoItem {
  id: string;
  youtubeId: string;
  title: string;
  artist: string;
  format: string;
  embedUrl: string;
  watchUrl: string;
  thumbnailUrl: string;
}

export const MUSIC_VIDEOS: VideoItem[] = [
  {
    id: 'bourbon-one-rock',
    youtubeId: 'YBbdgPqYb3w',
    title: 'Bourbon, One Rock',
    artist: 'Alexander Blue',
    format: 'Animated Visualizer',
    embedUrl: 'https://www.youtube.com/embed/YBbdgPqYb3w?rel=0',
    watchUrl: 'https://www.youtube.com/watch?v=YBbdgPqYb3w',
    thumbnailUrl: 'https://i.ytimg.com/vi/YBbdgPqYb3w/hqdefault.jpg',
  },
  {
    id: 'sugar-smack',
    youtubeId: 'Exq6zfybGFw',
    title: 'Sugar Smack',
    artist: 'Alexander Blue',
    format: 'Music Video',
    embedUrl: 'https://www.youtube.com/embed/Exq6zfybGFw?rel=0',
    watchUrl: 'https://www.youtube.com/watch?v=Exq6zfybGFw',
    thumbnailUrl: 'https://i.ytimg.com/vi/Exq6zfybGFw/hqdefault.jpg',
  },
  {
    id: 'cosmic-drift',
    youtubeId: 'JNzWEvdaAf0',
    title: 'Cosmic Drift',
    artist: 'Alexander Blue',
    format: 'Music Video',
    embedUrl: 'https://www.youtube.com/embed/JNzWEvdaAf0?rel=0',
    watchUrl: 'https://www.youtube.com/watch?v=JNzWEvdaAf0',
    thumbnailUrl: 'https://i.ytimg.com/vi/JNzWEvdaAf0/hqdefault.jpg',
  },
  {
    id: 'pocket-portal',
    youtubeId: 'qvZMssZD13c',
    title: 'Pocket Portal',
    artist: 'Alexander Blue',
    format: 'Music Video',
    embedUrl: 'https://www.youtube.com/embed/qvZMssZD13c?rel=0',
    watchUrl: 'https://www.youtube.com/watch?v=qvZMssZD13c',
    thumbnailUrl: 'https://i.ytimg.com/vi/qvZMssZD13c/hqdefault.jpg',
  },
];
