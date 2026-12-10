import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

interface BottomSheetProps {
  labelledBy: string;
  className?: string;
  onClose: () => void;
  /** Recibe la función que cierra la hoja con animación. */
  children: (close: () => void) => ReactNode;
}

const CLOSE_MS = 260;

/** Hoja inferior modal con animación de entrada/salida, cierre con Escape y clic afuera. */
export function BottomSheet({ labelledBy, className = "", onClose, children }: BottomSheetProps) {
  const [closing, setClosing] = useState(false);
  const closingRef = useRef(false);

  const close = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    setClosing(true);
    window.setTimeout(onClose, CLOSE_MS);
  }, [onClose]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <div
      className={`sheet-overlay ${closing ? "sheet-overlay--closing" : ""}`}
      onMouseDown={(event) => event.target === event.currentTarget && close()}
    >
      <section className={`sheet ${className}`} role="dialog" aria-modal="true" aria-labelledby={labelledBy}>
        <div className="sheet__handle" />
        <button className="round-close" type="button" onClick={close} aria-label="Cerrar">
          <Icon name="close" size={20} />
        </button>
        {children(close)}
      </section>
    </div>
  );
}
