import { useEffect, useRef } from "react";
import Hls from "hls.js";

interface VideoBackgroundProps {
  src: string;
  poster?: string;
  className?: string;
  type?: "hls" | "mp4";
  desaturated?: boolean;
}

export const VideoBackground = ({
  src,
  poster,
  className = "",
  type = "hls",
  desaturated = false,
}: VideoBackgroundProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (type === "hls" && Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(src);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch(() => {});
      });

      return () => {
        hls.destroy();
      };
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // For Safari native HLS support
      video.src = src;
    }
  }, [src, type]);

  return (
    <video
      ref={videoRef}
      src={type === "mp4" ? src : undefined}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      className={`${className} ${desaturated ? "saturate-0" : ""}`}
      style={{ objectFit: "cover" }}
    />
  );
};
