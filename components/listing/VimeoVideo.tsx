"use client";

import { useRef, useState } from "react";

export function VimeoVideo({ videoId, className = "" }: { videoId: string; className?: string }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  const togglePlay = () => {
    if (!iframeRef.current || !iframeRef.current.contentWindow) return;
    if (isPlaying) {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ method: "pause" }),
        "*"
      );
      setIsPlaying(false);
    } else {
      iframeRef.current.contentWindow.postMessage(
        JSON.stringify({ method: "play" }),
        "*"
      );
      setIsPlaying(true);
    }
  };

  return (
    <div
      onClick={togglePlay}
      className={`group relative aspect-video w-full cursor-pointer overflow-hidden rounded-2xl bg-line/50 select-none ${className}`}
      title="Clique para pausar / reproduzir"
    >
      <iframe
        ref={iframeRef}
        src={`https://player.vimeo.com/video/${videoId}?background=1&autoplay=1&loop=1&muted=1&api=1`}
        className="pointer-events-none h-full w-full object-cover"
        allow="autoplay; fullscreen; picture-in-picture"
      ></iframe>
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px] transition-opacity">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-ink shadow-lg">
            <svg
              className="ml-0.5 h-6 w-6 fill-current text-gray-900"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
}
