import { useId, useState, type ReactNode } from "react";
import { BUDGET_OPTIONS } from "../../data/budget";
import { COUNTRY_CODES } from "../../data/countryCodes";
import { normalize } from "../../lib/text";
import { Icon } from "../Icon";

export function Field({ label, optional, children }: { label: string; optional?: boolean; children: ReactNode }) {
  return (
    <label className="field">
      <span>
        {label} {optional && <small>(opcional)</small>}
      </span>
      {children}
    </label>
  );
}

interface CounterProps {
  label: string;
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

export function Counter({ label, value, min = 0, max = 20, onChange }: CounterProps) {
  return (
    <div className="counter" role="group" aria-label={label}>
      <span>{label}</span>
      <div>
        <button
          type="button"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          aria-label={`Quitar ${label.toLowerCase()}`}
        >
          −
        </button>
        <b aria-live="polite">{value}</b>
        <button
          type="button"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          aria-label={`Agregar ${label.toLowerCase()}`}
        >
          +
        </button>
      </div>
    </div>
  );
}

interface AutocompleteFieldProps {
  label: string;
  value: string;
  options: string[];
  placeholder: string;
  onChange: (value: string) => void;
}

/** Campo de texto libre con sugerencias (sin tildes, máximo 6). */
export function AutocompleteField({ label, value, options, placeholder, onChange }: AutocompleteFieldProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const query = normalize(value.trim());
  const matches = options.filter((option) => normalize(option).includes(query)).slice(0, 6);
  const visible = open && matches.length > 0 && !(matches.length === 1 && matches[0] === value);

  return (
    <label className="field autocomplete">
      <span>{label}</span>
      <input
        value={value}
        placeholder={placeholder}
        autoComplete="off"
        role="combobox"
        aria-expanded={visible}
        aria-controls={listId}
        onFocus={() => setOpen(true)}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onChange={(event) => {
          onChange(event.target.value);
          setOpen(true);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      />
      {visible && (
        <ul className="autocomplete__list" role="listbox" id={listId}>
          {matches.map((option) => (
            <li key={option} role="option" aria-selected={option === value}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(option);
                  setOpen(false);
                }}
              >
                <Icon name="map" size={14} />
                <span>
                  <b>{option}</b>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </label>
  );
}

/** Indicativo del celular del usuario: se puede escribir el código (+593) o buscar por país. */
export function CountryCodeSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const listId = useId();
  const matches = COUNTRY_CODES.filter(
    (item) => normalize(item.country).includes(normalize(search)) || item.code.includes(search.replace(/\s/g, "")),
  );

  return (
    <div className="country-code">
      <input
        value={open ? search : value}
        inputMode="text"
        aria-label="Código de país"
        aria-expanded={open}
        aria-controls={listId}
        role="combobox"
        placeholder="+57 o país"
        onFocus={() => {
          setSearch("");
          setOpen(true);
        }}
        onChange={(event) => {
          const next = event.target.value;
          setSearch(next);
          const trimmed = next.trim();
          if (/^\+?\d{1,4}$/.test(trimmed)) onChange(trimmed.startsWith("+") ? trimmed : `+${trimmed}`);
        }}
        onBlur={() => window.setTimeout(() => setOpen(false), 120)}
        onKeyDown={(event) => {
          if (event.key === "Escape") setOpen(false);
        }}
      />
      {open && matches.length > 0 && (
        <ul className="country-code__list" role="listbox" id={listId}>
          {matches.map((item) => (
            <li key={`${item.country}-${item.code}`} role="option" aria-selected={item.code === value}>
              <button
                type="button"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => {
                  onChange(item.code);
                  setSearch("");
                  setOpen(false);
                }}
              >
                <span>{item.country}</span>
                <b>{item.code}</b>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ChildrenAges({
  count,
  ages,
  onChange,
}: {
  count: number;
  ages: string[];
  onChange: (ages: string[]) => void;
}) {
  if (!count) return null;
  return (
    <div className="age-selectors">
      <span>Edad de cada niño</span>
      <div>
        {Array.from({ length: count }, (_, index) => (
          <select
            key={index}
            value={ages[index] ?? ""}
            onChange={(event) => {
              const next = [...ages];
              next[index] = event.target.value;
              onChange(next);
            }}
            aria-label={`Edad del niño ${index + 1}`}
          >
            <option value="">Niño {index + 1}</option>
            {Array.from({ length: 18 }, (_, age) => (
              <option key={age} value={age}>
                {age} {age === 1 ? "año" : "años"}
              </option>
            ))}
          </select>
        ))}
      </div>
    </div>
  );
}

export function BudgetField({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  return (
    <Field label="Presupuesto aproximado">
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">Selecciona un rango en COP</option>
        {BUDGET_OPTIONS.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}
