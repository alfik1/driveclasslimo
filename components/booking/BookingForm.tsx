"use client";

import Image from "next/image";
import { useId, useRef, useState, type FormEvent } from "react";
import Icon from "@/components/common/Icon";
import { TRIP_TYPES, type TripTypeId } from "@/constants/booking";
import type { BookingText } from "@/constants/content/types";
import { whatsappLink } from "@/lib/contact";
import { reservationToday, validateReservation, type Reservation } from "@/lib/reservation";
import { trackReservationEvent } from "@/lib/zoho-events";

type Vehicle = { id: string; name: string; photo: string | null; passengers: number; bags: number };

type BookingFormProps = {
  text: BookingText;
  vehicles: Vehicle[];
  places: string[];
  /** "{count} passengers" and "{count} bags" */
  passengersText: string;
  bagsText: string;
  recordWhatsApp?: boolean;
};

type Status =
  | { type: "idle" | "sending" | "emailSent" | "emailError" }
  | { type: "error"; fields: string[] }
  | { type: "whatsapp"; link: string };

const STEPS = ["service", "car", "details"] as const;

const count = (template: string, value: number) => template.replace("{count}", String(value));

/** getRandomValues also works on HTTP LAN previews, where randomUUID is unavailable. */
function newRequestId() {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Three-step reservation: service, car, then trip details. Sends to WhatsApp or email. */
export default function BookingForm({ text, vehicles, places, passengersText, bagsText, recordWhatsApp = false }: BookingFormProps) {
  const placesId = useId();
  const [step, setStep] = useState(0);
  const [tripType, setTripType] = useState<TripTypeId>("airport");
  const [vehicleId, setVehicleId] = useState(vehicles[0].id);
  const [pickup, setPickup] = useState("");
  const [dropoff, setDropoff] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState(1);
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const submitting = useRef(false);
  const lastRequest = useRef<{ snapshot: string; id: string } | null>(null);
  const isSending = status.type === "sending";

  const vehicle = vehicles.find((item) => item.id === vehicleId) ?? vehicles[0];
  const invalid = (field: string) => status.type === "error" && status.fields.includes(field);

  function chooseVehicle(next: Vehicle) {
    setVehicleId(next.id);
    setPassengers((current) => Math.min(current, next.passengers));
    setStatus({ type: "idle" });
  }

  function requestIdFor(details: Reservation, channel: "email" | "whatsapp") {
    const snapshot = JSON.stringify({ ...details, channel });
    if (lastRequest.current?.snapshot !== snapshot) lastRequest.current = { snapshot, id: newRequestId() };
    return lastRequest.current.id;
  }

  function summaryMessage() {
    return [
      text.message.heading,
      `${text.message.service}: ${text.trips[tripType]}`,
      `${text.message.car}: ${vehicle.name}`,
      ...(phone.trim() ? [`${text.phone}: ${phone.trim()}`] : []),
      `${text.pickup}: ${pickup.trim()}`,
      `${text.dropoff}: ${dropoff.trim()}`,
      `${text.date}: ${date}`,
      `${text.time}: ${time}`,
      `${text.passengers}: ${passengers}`,
    ].join("\n");
  }

  // Moves forward on the first two steps and sends the request on the last one
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;
    if (step < STEPS.length - 1) {
      setStep(step + 1);
      return;
    }

    const { submitter } = event.nativeEvent as SubmitEvent;
    const byEmail = submitter?.getAttribute("value") === "email";
    const details = { tripType, vehicleId, phone: phone.trim(), pickup: pickup.trim(), dropoff: dropoff.trim(), date, time, passengers };
    const validation = validateReservation(details);
    if (!validation.ok) {
      setStatus({ type: "error", fields: validation.fields });
      return;
    }

    if (!byEmail) {
      const link = whatsappLink(summaryMessage());
      window.open(link, "_blank", "noopener,noreferrer");
      setStatus({ type: "whatsapp", link });
      trackReservationEvent("reservation_whatsapp_handoff");
      if (recordWhatsApp) {
        // Open WhatsApp first. Optional reporting must never block the handoff.
        try {
          void fetch("/api/reservations", {
            method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ...validation.data, requestId: requestIdFor(validation.data, "whatsapp"), channel: "whatsapp", website }),
            keepalive: true,
          }).catch(() => {});
        } catch { /* Reporting is optional, including on HTTP LAN previews. */ }
      }
      return;
    }
    if (status.type === "emailSent") return;
    submitting.current = true;
    setStatus({ type: "sending" });
    try {
      const requestId = requestIdFor(validation.data, "email");
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...validation.data, requestId, website }),
        signal: AbortSignal.timeout(15_000),
      });
      const result: unknown = await response.json();
      if (response.ok && result && typeof result === "object" && "ok" in result && result.ok === true) {
        setStatus({ type: "emailSent" });
        trackReservationEvent("reservation_email_submitted");
      } else if (response.status === 400 && result && typeof result === "object" && "fields" in result && Array.isArray(result.fields)) {
        setStatus({ type: "error", fields: result.fields.filter((field): field is string => typeof field === "string") });
      } else {
        setStatus({ type: "emailError" });
      }
    } catch {
      setStatus({ type: "emailError" });
    } finally {
      submitting.current = false;
    }
  }

  const summary: [string, string | null][] = [
    [text.steps.service, text.trips[tripType]],
    [text.steps.car, vehicle.name],
    ...(phone.trim() ? [[text.phone, phone.trim()] as [string, string]] : []),
    [text.pickup, pickup.trim() || null],
    [text.dropoff, dropoff.trim() || null],
    [text.date, date ? `${date}${time ? ` · ${time}` : ""}` : null],
    [text.passengers, String(passengers)],
  ];

  return (
    <form className="bk" onSubmit={handleSubmit} onChange={() => { if (!submitting.current) setStatus({ type: "idle" }); }} aria-busy={isSending} noValidate>
      <label className="bk-honeypot" aria-hidden="true">
        Website
        <input name="website" value={website} onChange={(event) => setWebsite(event.target.value)} tabIndex={-1} autoComplete="off" />
      </label>
      <ol className="bk-progress" aria-label={text.stepCount.replace("{current}", String(step + 1)).replace("{total}", String(STEPS.length))}>
        {STEPS.map((name, index) => (
          <li key={name} data-state={index < step ? "done" : index === step ? "active" : "todo"}>
            <button type="button" disabled={index > step || isSending} onClick={() => setStep(index)} aria-current={index === step ? "step" : undefined}>
              <span className="bk-progress-dot">{index < step ? <Icon name="check" size={16} /> : index + 1}</span>
              <span className="bk-progress-name">{text.steps[name]}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="bk-layout">
        <div className="bk-steps">
          {/* Step 1: service */}
          <fieldset className="bk-step" hidden={step !== 0} disabled={isSending}>
            <legend>{text.tripTypesLabel}</legend>
            <div className="bk-cards bk-cards-service">
              {TRIP_TYPES.map((type) => (
                <label key={type.id} className="bk-card">
                  <input
                    type="radio"
                    name="service"
                    value={type.id}
                    className="srOnly"
                    checked={tripType === type.id}
                    onChange={() => setTripType(type.id)}
                  />
                  <span className="bk-card-icon">
                    <Icon name={type.icon} size={26} />
                  </span>
                  <span className="bk-card-title">{text.trips[type.id]}</span>
                  <span className="bk-card-note">{text.tripNotes[type.id]}</span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Step 2: car */}
          <fieldset className="bk-step" hidden={step !== 1} disabled={isSending}>
            <legend>{text.vehiclesLabel}</legend>
            <div className="bk-cards bk-cards-car">
              {vehicles.map((item) => (
                <label key={item.id} className="bk-card bk-card-car">
                  <input
                    type="radio"
                    name="vehicle"
                    value={item.id}
                    className="srOnly"
                    checked={vehicleId === item.id}
                    onChange={() => chooseVehicle(item)}
                  />
                  <span className="bk-card-photo">
                    {item.photo && <Image src={item.photo} alt="" fill sizes="(max-width: 700px) 45vw, 220px" />}
                  </span>
                  <span className="bk-card-title">{item.name}</span>
                  <span className="bk-card-note">
                    {count(passengersText, item.passengers)} · {count(bagsText, item.bags)}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* Step 3: trip details */}
          <fieldset className="bk-step" hidden={step !== 2} disabled={isSending}>
            <legend>{text.steps.details}</legend>
            <div className="bk-fields">
              <label className="bk-field bk-field-wide" data-invalid={invalid("phone") || undefined}>
                <span>{text.phone}</span>
                <span className="bk-input">
                  <Icon name="phone" size={20} />
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    autoComplete="tel"
                    placeholder={text.phonePlaceholder}
                    maxLength={40}
                    aria-invalid={invalid("phone")}
                  />
                </span>
              </label>

              <label className="bk-field bk-field-wide" data-invalid={invalid("pickup") || undefined}>
                <span>{text.pickup}</span>
                <span className="bk-input">
                  <Icon name="pin" size={20} />
                  <input
                    value={pickup}
                    onChange={(event) => setPickup(event.target.value)}
                    list={placesId}
                    placeholder={text.pickupPlaceholder}
                    autoComplete="off"
                    maxLength={250}
                    aria-invalid={invalid("pickup")}
                    required
                  />
                </span>
              </label>

              <label className="bk-field bk-field-wide" data-invalid={invalid("dropoff") || undefined}>
                <span>{text.dropoff}</span>
                <span className="bk-input">
                  <Icon name="route" size={20} />
                  <input
                    value={dropoff}
                    onChange={(event) => setDropoff(event.target.value)}
                    list={placesId}
                    placeholder={text.dropoffPlaceholder}
                    autoComplete="off"
                    maxLength={250}
                    aria-invalid={invalid("dropoff")}
                    required
                  />
                </span>
              </label>

              <label className="bk-field" data-invalid={invalid("date") || undefined}>
                <span>{text.date}</span>
                <span className="bk-input">
                  <Icon name="calendar" size={20} />
                  <input
                    type="date"
                    value={date}
                    onFocus={(event) => (event.target.min = reservationToday())}
                    onChange={(event) => setDate(event.target.value)}
                    aria-invalid={invalid("date")}
                    required
                  />
                </span>
              </label>

              <label className="bk-field" data-invalid={invalid("time") || undefined}>
                <span>{text.time}</span>
                <span className="bk-input">
                  <Icon name="clock" size={20} />
                  <input type="time" value={time} onChange={(event) => setTime(event.target.value)} aria-invalid={invalid("time")} required />
                </span>
              </label>

              <div className="bk-field bk-field-wide">
                <span id={`${placesId}-passengers`}>{text.passengers}</span>
                <div className="bk-stepper" role="group" aria-labelledby={`${placesId}-passengers`}>
                  <button
                    type="button"
                    aria-label={text.passengersLess}
                    disabled={passengers <= 1}
                    onClick={() => { setPassengers(passengers - 1); setStatus({ type: "idle" }); }}
                  >
                    −
                  </button>
                  <output aria-live="polite">{passengers}</output>
                  <button
                    type="button"
                    aria-label={text.passengersMore}
                    disabled={passengers >= vehicle.passengers}
                    onClick={() => { setPassengers(passengers + 1); setStatus({ type: "idle" }); }}
                  >
                    +
                  </button>
                  <small>{count(passengersText, vehicle.passengers)}</small>
                </div>
              </div>
            </div>

            <datalist id={placesId}>
              {places.map((place) => (
                <option key={place} value={place} />
              ))}
            </datalist>
          </fieldset>

          <div aria-live="polite">
            {status.type === "error" && <p className="bk-error">{text.error}</p>}
            {status.type === "sending" && <p className="bk-sent">{text.emailSending}</p>}
            {status.type === "emailSent" && <p className="bk-sent" role="status">{text.emailSent}</p>}
            {status.type === "emailError" && <p className="bk-error" role="alert">{text.emailError}</p>}
            {status.type === "whatsapp" && (
              <p className="bk-sent">
                {text.sent}{" "}
                <a href={status.link} target="_blank" rel="noopener noreferrer">
                  {text.retry}
                </a>
              </p>
            )}
          </div>

          <div className="bk-actions">
            {step > 0 && (
              <button type="button" className="bk-back" disabled={isSending} onClick={() => setStep(step - 1)}>
                <Icon name="arrowLeft" size={18} className="bk-arrow" />
                {text.back}
              </button>
            )}
            {step < STEPS.length - 1 ? (
              <button type="submit" className="bk-next">
                {text.next}
                <Icon name="arrowRight" size={18} className="bk-arrow" />
              </button>
            ) : (
              <>
                <button type="submit" className="bk-next" value="whatsapp" disabled={isSending}>
                  <Icon name="whatsapp" size={20} />
                  {text.submit}
                </button>
                <button type="submit" className="bk-email" value="email" disabled={isSending || status.type === "emailSent"}>
                  <Icon name="mail" size={20} />
                  {isSending ? text.emailSending : status.type === "emailSent" ? text.emailSentButton : text.email}
                </button>
              </>
            )}
          </div>
        </div>

        <aside className="bk-summary" aria-label={text.summaryTitle}>
          <div className="bk-summary-photo">
            {vehicle.photo && <Image key={vehicle.id} src={vehicle.photo} alt="" fill sizes="(max-width: 900px) 90vw, 360px" />}
          </div>
          <h3 className="bk-summary-title">{text.summaryTitle}</h3>
          <dl>
            {summary.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd data-empty={value ? undefined : ""}>{value ?? text.notSet}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </form>
  );
}
