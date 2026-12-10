import { useState } from "react";
import { DEFAULT_WHATSAPP_MESSAGE, LEGAL, MEDIA, SOCIAL_LINKS, WHATSAPP_DISPLAY, whatsappLink } from "../config/site";
import { SERVICES } from "../data/services";
import { TESTIMONIALS } from "../data/testimonials";
import { SERVICE_IDS, type ServiceId } from "../types";
import { Icon } from "./Icon";
import { OceanBackdrop } from "./OceanBackdrop";
import { PrivacySheet } from "./PrivacySheet";

interface HubProps {
  onService: (service: ServiceId) => void;
  onTestimonials: () => void;
}

/** Página principal tipo "link en bio". */
export function Hub({ onService, onTestimonials }: HubProps) {
  const [policy, setPolicy] = useState(false);

  return (
    <>
      <main className="hub">
        <OceanBackdrop />
        <section className="hub__content">
          <header className="profile">
            <div className="profile__photo">
              <img src={`${MEDIA}/logo_aeris.jpg`} alt="Aeris" />
            </div>
            <h1>AERIS</h1>
            <p>Hoteles · Parques · Cruceros · Viajes · Visas</p>
            <small>Tu próxima historia comienza aquí.</small>
          </header>

          <a className="whatsapp-button" href={whatsappLink(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noreferrer">
            <span>
              <Icon name="whatsapp" size={23} />
            </span>
            <b>
              Escríbenos por WhatsApp<small>{WHATSAPP_DISPLAY}</small>
            </b>
          </a>

          <button className="testimonial-button" type="button" onClick={onTestimonials}>
            <span className="testimonial-button__faces">
              {TESTIMONIALS.slice(0, 3).map((item) => (
                <img key={item.src} src={item.poster} alt="" loading="lazy" />
              ))}
            </span>
            <b>Mira lo que dicen nuestros viajeros</b>
            <Icon name="chevron" size={17} />
          </button>

          <nav className="service-list" aria-label="Servicios">
            {SERVICE_IDS.map((id) => {
              const item = SERVICES[id];
              return (
                <button
                  key={id}
                  className={`service-card ${id === "visas" ? "service-card--visa" : ""}`}
                  type="button"
                  onClick={() => onService(id)}
                >
                  {id === "visas" ? (
                    <img className="service-card__ameripass" src={`${MEDIA}/logo_ameripass.jpg`} alt="" />
                  ) : (
                    <span className="service-card__icon">
                      <Icon name={item.icon} />
                    </span>
                  )}
                  <span className="service-card__copy">
                    <b>{item.name}</b>
                    <small>{item.subtitle}</small>
                  </span>
                  <Icon name="chevron" size={18} />
                </button>
              );
            })}
          </nav>

          <div className="hub__socials">
            {SOCIAL_LINKS.map((link) => (
              <a key={link.url} href={link.url} target="_blank" rel="noreferrer" aria-label={link.label}>
                <Icon name={link.network} size={14} />
                {link.handle}
              </a>
            ))}
          </div>

          <footer className="hub__footer">
            <span>Aeris · RNT {LEGAL.rnt}</span>
            <i />
            <button type="button" onClick={() => setPolicy(true)}>
              Política de tratamiento de datos
            </button>
          </footer>
        </section>
      </main>
      {policy && <PrivacySheet onClose={() => setPolicy(false)} />}
    </>
  );
}
