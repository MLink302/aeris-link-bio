import type { Dispatch, SetStateAction } from "react";
import { ANY_PORT, CRUISE_DESTINATIONS, CRUISE_LINES, CRUISE_PORTS, OTHER_PORT, cabinsFor } from "../../data/cruises";
import { HOTEL_DESTINATIONS } from "../../data/destinations";
import type { CruiseLine, QuoteForm, ServiceId } from "../../types";
import { Icon } from "../Icon";
import { AutocompleteField, BudgetField, ChildrenAges, Counter, Field } from "./fields";

interface ServiceFieldsProps {
  service: ServiceId;
  data: QuoteForm;
  setData: Dispatch<SetStateAction<QuoteForm>>;
}

const PARKS = ["Disney", "Universal", "SeaWorld", "Six Flags", "Otro"];

const VISA_TYPES = [
  { title: "Primera vez", note: "Prepara tu solicitud" },
  { title: "Renovación", note: "Actualiza tu visa" },
  { title: "Negación previa", note: "Revisamos tu caso" },
  { title: "FOIA", note: "Recomendado con más de tres negaciones" },
];

/** Paso 2 del formulario: campos que cambian según el servicio. */
export function ServiceFields({ service, data, setData }: ServiceFieldsProps) {
  const update = <K extends keyof QuoteForm>(key: K, value: QuoteForm[K]) =>
    setData((current) => ({ ...current, [key]: value }));

  const today = new Date().toISOString().slice(0, 10);

  const travelers = (
    <>
      <div className="counter-grid">
        <Counter label="Adultos" value={data.adults} min={1} onChange={(value) => update("adults", value)} />
        <Counter
          label="Niños"
          value={data.children}
          max={10}
          onChange={(value) =>
            setData((current) => ({ ...current, children: value, childAges: current.childAges.slice(0, value) }))
          }
        />
      </div>
      <ChildrenAges count={data.children} ages={data.childAges} onChange={(value) => update("childAges", value)} />
    </>
  );

  const dates = (startLabel: string, endLabel: string) => (
    <div className="field-grid">
      <Field label={startLabel}>
        <input
          type="date"
          min={today}
          value={data.startDate}
          onChange={(e) => update("startDate", e.target.value)}
        />
      </Field>
      <Field label={endLabel}>
        <input
          type="date"
          min={data.startDate || today}
          value={data.endDate}
          onChange={(e) => update("endDate", e.target.value)}
        />
      </Field>
    </div>
  );

  const idea = (
    <Field label={service === "visas" ? "Cuéntanos tu caso" : "Cuéntanos tu idea"} optional>
      <textarea
        rows={3}
        maxLength={500}
        value={data.idea}
        onChange={(e) => update("idea", e.target.value)}
        placeholder="Detalles que quieras compartirnos..."
      />
    </Field>
  );

  const budget = <BudgetField value={data.budget} onChange={(value) => update("budget", value)} />;

  if (service === "visas") {
    return (
      <>
        <p className="field-title">Tipo de trámite</p>
        <div className="visa-cards">
          {VISA_TYPES.map((item) => (
            <button
              type="button"
              key={item.title}
              className={data.visaType === item.title ? "selected" : ""}
              aria-pressed={data.visaType === item.title}
              onClick={() => update("visaType", item.title)}
            >
              <b>{item.title}</b>
              <small>{item.note}</small>
            </button>
          ))}
        </div>
        <Counter label="Número de personas" value={data.people} min={1} onChange={(value) => update("people", value)} />
        <Field label="Ciudad">
          <input value={data.city} onChange={(e) => update("city", e.target.value)} placeholder="Ej. Bogotá" />
        </Field>
        {idea}
      </>
    );
  }

  if (service === "cruceros") {
    const cabins = cabinsFor(data.cruiseLine);
    const selectLine = (line: CruiseLine) =>
      setData((current) => ({
        ...current,
        cruiseLine: line,
        departurePort: ANY_PORT,
        otherPort: "",
        cabin: cabinsFor(line).some((cabin) => cabin.name === current.cabin) ? current.cabin : "Interior",
      }));

    return (
      <>
        <AutocompleteField
          label="Destino"
          value={data.cruiseDestination}
          options={CRUISE_DESTINATIONS}
          placeholder="Busca un destino"
          onChange={(value) => update("cruiseDestination", value)}
        />
        <p className="field-title">Naviera</p>
        <div className="cruise-line-select">
          {CRUISE_LINES.map((line) => (
            <button
              type="button"
              key={line}
              className={data.cruiseLine === line ? "selected" : ""}
              aria-pressed={data.cruiseLine === line}
              onClick={() => selectLine(line)}
            >
              <span>
                <Icon name="ship" size={16} />
              </span>
              <b>{line}</b>
            </button>
          ))}
        </div>
        {data.cruiseLine === "Disney Cruise Line" && (
          <p className="disney-note">
            <Icon name="sparkle" size={14} /> Disney es ideal para familias con niños
          </p>
        )}
        <Field label="Puerto de salida">
          <select value={data.departurePort} onChange={(event) => update("departurePort", event.target.value)}>
            <option>{ANY_PORT}</option>
            {CRUISE_PORTS[data.cruiseLine].map((port) => (
              <option key={port}>{port}</option>
            ))}
            <option>{OTHER_PORT}</option>
          </select>
        </Field>
        {data.departurePort === OTHER_PORT && (
          <Field label="¿Desde qué puerto?">
            <input
              value={data.otherPort}
              onChange={(event) => update("otherPort", event.target.value)}
              placeholder="Escribe el puerto de salida"
            />
          </Field>
        )}
        {dates("Fecha de inicio", "Fecha de fin")}
        <p className="field-title">Elige tu cabina</p>
        <div className={`cabin-cards ${cabins.length === 4 ? "cabin-cards--four" : ""}`}>
          {cabins.map((cabin) => (
            <button
              type="button"
              key={cabin.name}
              className={data.cabin === cabin.name ? "selected" : ""}
              aria-pressed={data.cabin === cabin.name}
              onClick={() => update("cabin", cabin.name)}
            >
              <img
                src={cabin.image}
                alt=""
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.style.visibility = "hidden";
                }}
              />
              <b>{cabin.name}</b>
            </button>
          ))}
        </div>
        {travelers}
        {budget}
        {idea}
      </>
    );
  }

  return (
    <>
      {service === "parques" ? (
        <>
          <p className="field-title">¿Qué parque(s)?</p>
          <div className="choice-chips">
            {PARKS.map((park) => {
              const selected = data.parks.includes(park);
              return (
                <button
                  type="button"
                  key={park}
                  className={selected ? "selected" : ""}
                  aria-pressed={selected}
                  onClick={() =>
                    update("parks", selected ? data.parks.filter((item) => item !== park) : [...data.parks, park])
                  }
                >
                  {selected && <Icon name="check" size={13} />} {park}
                </button>
              );
            })}
          </div>
        </>
      ) : service === "hoteles" ? (
        <AutocompleteField
          label="Destino"
          value={data.destination}
          options={HOTEL_DESTINATIONS}
          placeholder="País o ciudad"
          onChange={(value) => update("destination", value)}
        />
      ) : (
        <Field label="Destino o destinos">
          <input
            value={data.destination}
            onChange={(e) => update("destination", e.target.value)}
            placeholder="¿A dónde quieres viajar?"
          />
        </Field>
      )}
      {dates("Inicio", "Fin")}
      {travelers}
      <Counter label="Número de habitaciones" value={data.rooms} min={1} onChange={(value) => update("rooms", value)} />
      {budget}
      {idea}
    </>
  );
}
