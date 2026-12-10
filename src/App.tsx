import { Hub } from "./components/Hub";

export default function App() {
  return (
    <div className="phone-mock">
      <div className="app-shell">
        {/* La landing de servicios y el visor de testimonios se conectan en los siguientes PRs. */}
        <Hub onService={() => undefined} onTestimonials={() => undefined} />
      </div>
    </div>
  );
}
