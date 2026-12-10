import { whatsappLink } from "../config/site";
import { BottomSheet } from "./BottomSheet";
import { Icon } from "./Icon";

/** Vista previa del mensaje antes de abrir WhatsApp. */
export function WhatsAppPreview({ message, onClose }: { message: string; onClose: () => void }) {
  const time = new Intl.DateTimeFormat("es-CO", { hour: "numeric", minute: "2-digit" }).format(new Date());
  return (
    <BottomSheet labelledBy="preview-title" className="message-preview" onClose={onClose}>
      {() => (
        <>
          <span className="eyebrow">CONFIRMA TU SOLICITUD</span>
          <h2 id="preview-title">Así llegará tu mensaje</h2>
          <div className="chat-preview">
            <p>{message}</p>
            <small>{time} ✓✓</small>
          </div>
          <a className="send-whatsapp" href={whatsappLink(message)} target="_blank" rel="noreferrer">
            <Icon name="whatsapp" /> Enviar por WhatsApp
          </a>
        </>
      )}
    </BottomSheet>
  );
}
