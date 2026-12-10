import { useEffect, useMemo, useRef, useState } from "react";
import { whatsappLink } from "../config/site";
import { testimonialsFor } from "../data/testimonials";
import type { ServiceId } from "../types";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";

interface TestimonialViewerProps {
  /** null = todos los testimonios (desde el hub). */
  service: ServiceId | null;
  onClose: () => void;
}

/** Visor vertical estilo TikTok: un video por pantalla, scroll con snap. */
export function TestimonialViewer({ service, onClose }: TestimonialViewerProps) {
  const items = useMemo(() => testimonialsFor(service), [service]);
  const refs = useRef<(HTMLVideoElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const videos = refs.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target as HTMLVideoElement;
          if (entry.isIntersecting && entry.intersectionRatio > 0.7) {
            setActive(videos.indexOf(video));
            setProgress(0);
            setPlaying(true);
            video.play().catch(() => setPlaying(false));
          } else {
            video.pause();
          }
        });
      },
      { threshold: [0.7] },
    );
    videos.forEach((video) => video && observer.observe(video));
    return () => observer.disconnect();
  }, [items]);

  useEffect(() => {
    refs.current.forEach((video, index) => {
      if (!video) return;
      video.muted = muted;
      if (index !== active) video.pause();
    });
  }, [active, muted]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const togglePlayback = () => {
    const video = refs.current[active];
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => undefined);
      setPlaying(true);
    } else {
      video.pause();
      setPlaying(false);
    }
  };

  const share = async () => {
    const data = { title: "Experiencias Aeris", text: "Mira lo que dicen los viajeros de Aeris.", url: window.location.href };
    if (navigator.share) await navigator.share(data).catch(() => undefined);
    else await navigator.clipboard?.writeText(window.location.href).catch(() => undefined);
  };

  return (
    <section className="testimonial-viewer" role="dialog" aria-modal="true" aria-label="Testimonios de viajeros">
      <div className="testimonial-progress">
        <span style={{ width: `${progress}%` }} />
      </div>
      <button className="viewer-close" type="button" onClick={onClose} aria-label="Cerrar testimonios">
        <Icon name="close" />
      </button>
      <button
        className="viewer-sound"
        type="button"
        onClick={() => setMuted((value) => !value)}
        aria-label={muted ? "Activar sonido" : "Silenciar"}
      >
        <Icon name={muted ? "muted" : "sound"} size={19} />
      </button>
      <BrandLogo brand={service === "visas" ? "ameripass" : "aeris"} compact />
      <div className="testimonial-feed">
        {items.map((item, index) => (
          <article className="testimonial-slide" key={item.src}>
            <video
              ref={(node) => {
                refs.current[index] = node;
              }}
              src={item.src}
              poster={item.poster}
              playsInline
              muted={muted}
              loop
              preload={index === 0 ? "auto" : "metadata"}
              onClick={togglePlayback}
              onTimeUpdate={(event) => {
                if (index !== active) return;
                const video = event.currentTarget;
                setProgress(video.duration ? (video.currentTime / video.duration) * 100 : 0);
              }}
            />
            {index === active && !playing && (
              <button className="viewer-play" type="button" onClick={togglePlayback} aria-label="Reproducir">
                <Icon name="play" size={34} />
              </button>
            )}
            <div className="testimonial-meta">
              <span>{item.label}</span>
              <b>Historias reales, viajes inolvidables.</b>
            </div>
            <div className="testimonial-actions">
              <a
                href={whatsappLink(
                  item.service === "visas"
                    ? "¡Hola Ameri.Pass! Vi uno de sus testimonios y quiero asesoría para mi visa."
                    : "¡Hola Aeris! Vi uno de sus testimonios y quiero algo así.",
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>
                  <Icon name="whatsapp" />
                </span>
                Quiero algo así
              </a>
              <button type="button" onClick={share}>
                <span>
                  <Icon name="share" />
                </span>
                Compartir
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
