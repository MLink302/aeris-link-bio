import { useCallback, useEffect, useState } from "react";
import { Hub } from "./components/Hub";
import { ServicePage } from "./components/ServicePage";
import { TestimonialViewer } from "./components/TestimonialViewer";
import { isServiceId, type ServiceId } from "./types";

/**
 * Navegación sin router: el servicio abierto vive en la URL (?servicio=cruceros),
 * así cada servicio tiene su propio enlace (útil para anuncios e historias) y el
 * botón "atrás" del celular vuelve al hub.
 */
const PARAM = "servicio";

function serviceFromUrl(): ServiceId | null {
  const value = new URLSearchParams(window.location.search).get(PARAM);
  return isServiceId(value) ? value : null;
}

function urlFor(service: ServiceId | null): string {
  const url = new URL(window.location.href);
  if (service) url.searchParams.set(PARAM, service);
  else url.searchParams.delete(PARAM);
  return `${url.pathname}${url.search}${url.hash}`;
}

function scrollToTop() {
  document.querySelector(".app-shell")?.scrollTo({ top: 0 });
  window.scrollTo(0, 0);
}

export default function App() {
  const [service, setService] = useState<ServiceId | null>(serviceFromUrl);
  const [viewer, setViewer] = useState<{ service: ServiceId | null } | null>(null);

  useEffect(() => {
    const onPop = () => {
      setService(serviceFromUrl());
      setViewer(null);
      scrollToTop();
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const openService = (id: ServiceId) => {
    window.history.pushState({ fromHub: true }, "", urlFor(id));
    setService(id);
    scrollToTop();
  };

  const changeService = (id: ServiceId) => {
    window.history.replaceState(window.history.state, "", urlFor(id));
    setService(id);
  };

  const goHome = () => {
    // Si llegamos desde el hub, "volver" equivale al botón atrás del navegador.
    if (window.history.state?.fromHub) {
      window.history.back();
      return;
    }
    // Si entraron directo con ?servicio=..., reemplazamos la entrada por el hub.
    window.history.replaceState(null, "", urlFor(null));
    setService(null);
    scrollToTop();
  };

  const closeViewer = useCallback(() => setViewer(null), []);

  return (
    <div className="phone-mock">
      <div className="app-shell">
        {service ? (
          <ServicePage
            key="service"
            service={service}
            onServiceChange={changeService}
            onBack={goHome}
            onTestimonials={(id) => setViewer({ service: id })}
          />
        ) : (
          <Hub onService={openService} onTestimonials={() => setViewer({ service: null })} />
        )}
        {viewer && <TestimonialViewer service={viewer.service} onClose={closeViewer} />}
      </div>
    </div>
  );
}
