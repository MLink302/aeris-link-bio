import { useEffect, useRef, useState, type FormEvent } from "react";
import { whatsappLink } from "../config/site";
import { SERVICES } from "../data/services";
import { testimonialsFor } from "../data/testimonials";
import { INITIAL_FORM, buildMessage, validateContact } from "../lib/message";
import { SERVICE_IDS, type ServiceId } from "../types";
import { BrandLogo } from "./BrandLogo";
import { Field, CountryCodeSelect } from "./form/fields";
import { ServiceFields } from "./form/ServiceFields";
import { Icon } from "./Icon";
import { PrivacySheet } from "./PrivacySheet";
import { WhatsAppPreview } from "./WhatsAppPreview";

interface ServicePageProps {
  service: ServiceId;
  onServiceChange: (service: ServiceId) => void;
  onBack: () => void;
  onTestimonials: (service: ServiceId) => void;
}

const STEP_TITLES = ["Confirma tu servicio", "Cuéntanos tu plan", "¿Dónde te contactamos?"];

function TestimonialTeaser({ service, onOpen }: { service: ServiceId; onOpen: () => void }) {
  return (
    <button className="landing-testimonials" type="button" onClick={onOpen}>
      <span className="landing-testimonials__faces">
        {testimonialsFor(service)
          .slice(0, 3)
          .map((item) => (
            <img key={item.src} src={item.poster} alt="" loading="lazy" />
          ))}
      </span>
      <span>
        <b>Conoce la opinión</b>
        <small>de nuestros viajeros</small>
      </span>
      <Icon name="chevron" size={17} />
    </button>
  );
}

/** Landing general: el servicio elegido cambia el video, el texto y el formulario. */
export function ServicePage({ service, onServiceChange, onBack, onTestimonials }: ServicePageProps) {
  const [step, setStep] = useState(1);
  const [data, setData] = useState(INITIAL_FORM);
  const [consent, setConsent] = useState(false);
  const [policy, setPolicy] = useState(false);
  const [preview, setPreview] = useState(false);
  const [muted, setMuted] = useState(true);
  const [error, setError] = useState("");
  const [actionsVisible, setActionsVisible] = useState(false);
  const actionsRef = useRef<HTMLDivElement>(null);
  const info = SERVICES[service];
  const isVisa = service === "visas";

  useEffect(() => {
    const node = actionsRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActionsVisible(entry.isIntersecting), {
      rootMargin: "0px 0px -20px 0px",
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const goToStep = (next: number) => {
    setStep(next);
    document.querySelector(".form-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step < 3) return goToStep(step + 1);
    const problem = validateContact(data, consent);
    if (problem) return setError(problem);
    setError("");
    setPreview(true);
  };

  const clearError = () => error && setError("");

  return (
    <main className={`service-page ${isVisa ? "service-page--visa" : ""}`}>
      <header className="topbar">
        <button type="button" onClick={onBack} aria-label="Volver al inicio">
          <Icon name="arrow" />
        </button>
        <BrandLogo brand={isVisa ? "ameripass" : "aeris"} compact />
      </header>

      <div className="service-selector" role="tablist" aria-label="Selecciona un servicio">
        {SERVICE_IDS.map((id) => (
          <button
            type="button"
            role="tab"
            key={id}
            aria-selected={service === id}
            className={service === id ? "selected" : ""}
            onClick={() => {
              onServiceChange(id);
              setStep(1);
            }}
          >
            <Icon name={SERVICES[id].icon} size={15} /> {SERVICES[id].shortName}
          </button>
        ))}
      </div>

      <section className="service-hero" key={service}>
        <div className={`service-media ${info.wide ? "service-media--wide" : ""}`}>
          <video src={info.video} poster={info.poster} playsInline muted={muted} loop autoPlay preload="metadata" />
          <button className="media-sound" type="button" onClick={() => setMuted((value) => !value)}>
            <Icon name={muted ? "muted" : "sound"} size={18} /> {muted ? "Activar sonido" : "Silenciar"}
          </button>
        </div>
        <span className="eyebrow">{isVisa ? "AMERI.PASS · ESTRATEGIA MIGRATORIA" : "VIAJES QUE SE QUEDAN CONTIGO"}</span>
        <h1>{info.headline}</h1>
        <p>{info.copy}</p>
        {isVisa && (
          <div className="visa-disclaimer">
            <Icon name="passport" size={16} /> No se garantiza aprobación, decisión exclusiva de autoridad consular.
          </div>
        )}
        <TestimonialTeaser service={service} onOpen={() => onTestimonials(service)} />
      </section>

      <section className="form-card" aria-labelledby="form-title">
        <div className="form-heading">
          <div>
            <span>PASO {step} DE 3</span>
            <h2 id="form-title">{STEP_TITLES[step - 1]}</h2>
          </div>
          <b>{Math.round((step / 3) * 100)}%</b>
        </div>
        <div className="progress" role="progressbar" aria-valuemin={1} aria-valuemax={3} aria-valuenow={step}>
          <span style={{ width: `${(step / 3) * 100}%` }} />
        </div>

        <form onSubmit={submit} noValidate>
          {step === 1 && (
            <>
              <p className="form-intro">
                Elegiste <b>{info.name}</b>. Puedes cambiar el servicio arriba antes de continuar.
              </p>
              <div className="selected-service">
                <span>
                  <Icon name={info.icon} />
                </span>
                <div>
                  <b>{info.headline}</b>
                  <small>{info.subtitle}</small>
                </div>
                <Icon name="check" />
              </div>
            </>
          )}

          {step === 2 && <ServiceFields service={service} data={data} setData={setData} />}

          {step === 3 && (
            <>
              <Field label="Nombre">
                <input
                  value={data.name}
                  autoComplete="name"
                  maxLength={60}
                  onChange={(e) => {
                    setData((current) => ({ ...current, name: e.target.value }));
                    clearError();
                  }}
                  placeholder="Tu nombre"
                />
              </Field>
              <Field label="Celular / WhatsApp">
                <div className="phone-input">
                  <CountryCodeSelect
                    value={data.countryCode}
                    onChange={(countryCode) => {
                      setData((current) => ({ ...current, countryCode }));
                      clearError();
                    }}
                  />
                  <input
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={15}
                    value={data.phone}
                    onChange={(e) => {
                      setData((current) => ({ ...current, phone: e.target.value.replace(/\D/g, "").slice(0, 15) }));
                      clearError();
                    }}
                    placeholder="Número de celular"
                  />
                </div>
              </Field>
              <label className="consent">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => {
                    setConsent(e.target.checked);
                    clearError();
                  }}
                />
                <span>
                  Autorizo el tratamiento de mis datos según la{" "}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setPolicy(true);
                    }}
                  >
                    Política de tratamiento de datos
                  </button>
                  .
                </span>
              </label>
              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}
            </>
          )}

          <div className="form-actions" ref={actionsRef}>
            {step > 1 && (
              <button className="back-button" type="button" onClick={() => goToStep(step - 1)}>
                Atrás
              </button>
            )}
            <button className="primary-button" type="submit">
              {step === 3 ? (
                <>
                  <Icon name="whatsapp" /> Enviar por WhatsApp
                </>
              ) : (
                <>
                  Continuar <Icon name="chevron" size={18} />
                </>
              )}
            </button>
          </div>
        </form>
      </section>

      <footer className="disclaimer">
        Aeris · Viajes diseñados contigo.
        <button type="button" onClick={() => setPolicy(true)}>
          Política de tratamiento de datos
        </button>
      </footer>

      <a
        className={`floating-whatsapp ${actionsVisible ? "floating-whatsapp--hidden" : ""}`}
        tabIndex={actionsVisible ? -1 : undefined}
        href={whatsappLink(`¡Hola ${isVisa ? "Ameri.Pass" : "Aeris"}! Necesito ayuda con mi solicitud.`)}
        target="_blank"
        rel="noreferrer"
        aria-label="Hablar por WhatsApp"
      >
        <Icon name="whatsapp" size={27} />
      </a>

      {policy && (
        <PrivacySheet
          fromForm={step === 3}
          visa={isVisa}
          onClose={() => setPolicy(false)}
          onAccept={() => {
            setConsent(true);
            clearError();
          }}
        />
      )}
      {preview && <WhatsAppPreview message={buildMessage(service, data)} onClose={() => setPreview(false)} />}
    </main>
  );
}
