import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { IMAGE_EXTENSIONS, IMAGES, imagePath } from "../data/images";
import { mediaExists } from "../lib/media";

export default function HeroVideo() {
  const videoRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const [saveData] = useState(() => Boolean(navigator.connection?.saveData));
  const [sources, setSources] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    (async () => {
      let poster = null;
      for (const extension of IMAGE_EXTENSIONS) {
        const candidate = imagePath(IMAGES.heroPoster, extension);
        if (await mediaExists(candidate, "image/")) {
          poster = candidate;
          break;
        }
      }
      const [mp4, webm] = await Promise.all([
        mediaExists(imagePath(IMAGES.hero, ".mp4"), "video/"),
        mediaExists(imagePath(IMAGES.hero, ".webm"), "video/"),
      ]);
      if (active) setSources({ poster, mp4, webm });
    })();
    return () => {
      active = false;
    };
  }, []);

  const showVideo = Boolean(sources?.mp4) && !reducedMotion && !saveData && !failed;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !showVideo) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [showVideo]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-navy">
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#16324f_0%,#0b1f33_55%,#071523_100%)]" />
      {sources?.poster && (
        <img
          src={sources.poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      {showVideo && (
        <video
          ref={videoRef}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
            playing ? "opacity-100" : "opacity-0"
          }`}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={sources.poster ?? undefined}
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => setFailed(true)}
        >
          {sources.webm && (
            <source src={imagePath(IMAGES.hero, ".webm")} type="video/webm" />
          )}
          <source
            src={imagePath(IMAGES.hero, ".mp4")}
            type="video/mp4"
            onError={() => setFailed(true)}
          />
        </video>
      )}
    </div>
  );
}
