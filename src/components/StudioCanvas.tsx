'use client';

import { useEffect, useRef } from 'react';

// Lightweight, hardware-accelerated WebGL fluid audio-reactive ribbon
export default function StudioCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'high-performance' });
    if (!gl) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas || !gl) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      gl.viewport(0, 0, width, height);
    };
    window.addEventListener('resize', onResize);

    const vsSource = `
      attribute vec2 aPosition;
      void main() {
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      uniform vec2 uResolution;
      uniform float uTime;
      uniform vec2 uMouse;

      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - uResolution.xy) / min(uResolution.x, uResolution.y);
        
        // Fluid harmonic wave displacement (synced to simulated musical harmonics)
        float d = length(uv);
        float angle = atan(uv.y, uv.x);

        float wave1 = sin(uv.x * 3.5 + uTime * 0.8) * 0.35;
        float wave2 = cos(uv.y * 4.0 - uTime * 0.6) * 0.25;
        float wave3 = sin((uv.x + uv.y) * 2.5 + uTime * 1.2) * 0.2;

        float ribbon = abs(uv.y - (wave1 + wave2 + wave3) * 0.45);
        ribbon = 0.022 / (ribbon + 0.032);

        // Core cyan/blue audio palette
        vec3 colorCyan = vec3(0.0, 0.94, 1.0);
        vec3 colorBlue = vec3(0.12, 0.35, 1.0);
        vec3 colorPurple = vec3(0.48, 0.15, 0.95);

        vec3 col = mix(colorBlue, colorCyan, sin(uTime * 0.5 + uv.x) * 0.5 + 0.5);
        col = mix(col, colorPurple, cos(angle * 2.0 + uTime * 0.4) * 0.5 + 0.5);
        col *= ribbon;

        gl_FragColor = vec4(col, min(length(col) * 0.55, 0.42));
      }
    `;

    function createShader(glCtx: WebGLRenderingContext, type: number, source: string) {
      const shader = glCtx.createShader(type);
      if (!shader) return null;
      glCtx.shaderSource(shader, source);
      glCtx.compileShader(shader);
      if (!glCtx.getShaderParameter(shader, glCtx.COMPILE_STATUS)) {
        glCtx.deleteShader(shader);
        return null;
      }
      return shader;
    }

    const vs = createShader(gl, gl.VERTEX_SHADER, vsSource);
    const fs = createShader(gl, gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posAttr = gl.getAttribLocation(program, 'aPosition');
    gl.enableVertexAttribArray(posAttr);
    gl.vertexAttribPointer(posAttr, 2, gl.FLOAT, false, 0, 0);

    const uRes = gl.getUniformLocation(program, 'uResolution');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uMouse = gl.getUniformLocation(program, 'uMouse');

    gl.viewport(0, 0, width, height);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener('mousemove', onMouseMove);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let isInView = true;

    const render = () => {
      if (!gl) return;
      const elapsed = prefersReducedMotion ? 1.2 : (performance.now() - start) * 0.001;

      gl.uniform2f(uRes, width, height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uMouse, mouseX, mouseY);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      if (!prefersReducedMotion && isInView) {
        animId = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextInView = entry.isIntersecting;
        if (nextInView && !isInView && !prefersReducedMotion) {
          isInView = true;
          animId = requestAnimationFrame(render);
        } else {
          isInView = nextInView;
          if (!isInView && animId) {
            cancelAnimationFrame(animId);
            animId = 0;
          }
        }
      },
      { threshold: 0 }
    );
    observer.observe(canvas);

    render();

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMove);
      if (animId) {
        cancelAnimationFrame(animId);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none w-full h-full" />;
}
