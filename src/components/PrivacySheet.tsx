import { LEGAL, WHATSAPP_DISPLAY } from "../config/site";
import { BottomSheet } from "./BottomSheet";

interface PrivacySheetProps {
  /** Abierta desde el formulario: el botón dice "Acepto" y marca la autorización. */
  fromForm?: boolean;
  visa?: boolean;
  onClose: () => void;
  onAccept?: () => void;
}

/** Política de tratamiento de datos (Ley 1581 de 2012). */
export function PrivacySheet({ fromForm, visa, onClose, onAccept }: PrivacySheetProps) {
  const responsible = visa ? "Aeris y Ameri.Pass" : "Aeris";
  return (
    <BottomSheet labelledBy="policy-title" className="privacy-sheet" onClose={onClose}>
      {(close) => (
        <>
          <div className="privacy-sheet__content">
            <span className="eyebrow">TU INFORMACIÓN ESTÁ SEGURA</span>
            <h2 id="policy-title">Política de tratamiento de datos</h2>
            <div className="privacy-sheet__copy">
              <p>
                <b>{responsible}</b> ({LEGAL.companyName}, NIT {LEGAL.nit}) trata tus datos personales conforme a la
                Ley 1581 de 2012 y al Decreto 1377 de 2013, compilado en el Decreto 1074 de 2015.
              </p>
              <h3>¿Qué datos recogemos?</h3>
              <p>
                Tu nombre, tu número de celular y los detalles del viaje o trámite que nos compartes en el formulario.
              </p>
              <h3>¿Para qué los usamos?</h3>
              <p>
                Únicamente para responder tu solicitud y preparar tu cotización por WhatsApp. No vendemos ni
                compartimos tu información con terceros. Este sitio no guarda tus datos: el formulario solo arma el
                mensaje que tú decides enviar.
              </p>
              <h3>Tus derechos</h3>
              <p>
                Puedes conocer, actualizar, rectificar y solicitar la supresión de tus datos, y revocar esta
                autorización. Para ejercer estos derechos escríbenos a {LEGAL.email} o al WhatsApp {WHATSAPP_DISPLAY}.
              </p>
            </div>
          </div>
          <div className="privacy-sheet__footer">
            <button
              className="primary-button"
              type="button"
              onClick={() => {
                if (fromForm) onAccept?.();
                close();
              }}
            >
              {fromForm ? "Acepto" : "Entendido"}
            </button>
          </div>
        </>
      )}
    </BottomSheet>
  );
}
