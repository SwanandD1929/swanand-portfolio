import React, { useEffect, useRef } from "react";
import Hls from "hls.js";

export default function HlsVideoBg() {
  const videoRef = useRef(null);
  const hlsUrl = "https://stream.mux.com/kimF2ha9zLrX64H00UgLGPflCzNtl1T0215MlAmeOztv8.m3u8";

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let hls = null;

    if (Hls.isSupported()) {
      hls = new Hls({
        maxMaxBufferLength: 10,
        enableWorker: true,
        lowLatencyMode: true,
      });
      hls.loadSource(hlsUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((err) => {
          console.log("Auto-play blocked or failed", err);
        });
      });

      hls.on(Hls.Events.ERROR, (event, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              break;
          }
        }
      });
    } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
      // Native support (Safari / iOS Chrome etc.)
      video.src = hlsUrl;
      video.addEventListener("loadedmetadata", () => {
        video.play().catch((err) => {
          console.log("Native auto-play blocked or failed", err);
        });
      });
    }

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-0">
      {/* Video Element */}
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        className="w-full h-full object-cover scale-[1.02] filter brightness-[0.4] contrast-[1.1]"
      />

      {/* Darkened Cinematic Gradient Masking */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/40 to-black z-10" />

      {/* Neon Purple ambient glow overlay */}
      <div className="absolute inset-0 bg-radial-[circle_at_50%_50%,rgba(139,92,246,0.12)_0%,rgba(0,0,0,0.6)_80%] mix-blend-screen z-10" />

      {/* Sci-fi Telemetry Space Grid overlay */}
      <div className="absolute inset-0 grid-overlay opacity-30 z-10" />

      {/* Telemetry Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%)] z-10" />
    </div>
  );
}
