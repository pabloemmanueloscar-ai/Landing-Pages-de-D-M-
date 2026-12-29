"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Mail, MessageCircle, MessageSquareText, ShieldCheck } from "lucide-react";
import { contactSchema, type ContactValues } from "@site/lib/schemas/contact";
import { buildWhatsAppUrl, SERVICE_SELECT_EVENT } from "@site/lib/whatsapp";
import { SectionHeading } from "@site/components/ui/section-heading";

type FieldName = keyof ContactValues;
type FieldErrors = Partial<Record<FieldName, string>>;

const SERVICE_OPTIONS: readonly ContactValues["service"][] = [
  "Diseño web",
  "Desarrollo web",
  "Landing page",
  "Web profesional",
  "Portafolio profesional",
  "Web para restaurante",
  "Rediseño web",
  "Todavía no lo sé",
];

export function ContactSection() {
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState("");
  const [statusTone, setStatusTone] = useState<"idle" | "success" | "info">("idle");
  const [validatedData, setValidatedData] = useState<ContactValues | null>(null);
  const [selectedService, setSelectedService] = useState<ContactValues["service"]>("Diseño web");
  const [messageLength, setMessageLength] = useState(0);

  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const businessRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const onSelectService = (event: Event) => {
      const detail = (event as CustomEvent<{ service?: ContactValues["service"] }>).detail;
      if (detail?.service && SERVICE_OPTIONS.includes(detail.service)) {
        setSelectedService(detail.service);
      }
    };
    window.addEventListener(SERVICE_SELECT_EVENT, onSelectService);
    return () => window.removeEventListener(SERVICE_SELECT_EVENT, onSelectService);
  }, []);

  function readFormValues(): Partial<ContactValues> {
    if (!formRef.current) return { service: selectedService };
    const formData = new FormData(formRef.current);
    return {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      businessType: String(formData.get("businessType") ?? ""),
      service: String(formData.get("service") ?? selectedService) as ContactValues["service"],
      message: String(formData.get("message") ?? ""),
    };
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    setStatusTone("idle");

    const parsed = contactSchema.safeParse(readFormValues());

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (
          typeof field === "string" &&
          field in { name: 1, email: 1, businessType: 1, service: 1, message: 1 }
        ) {
          fieldErrors[field as FieldName] ??= issue.message;
        }
      }
      setErrors(fieldErrors);
      setValidatedData(null);
      if (fieldErrors.name) nameRef.current?.focus();
      else if (fieldErrors.email) emailRef.current?.focus();
      else if (fieldErrors.businessType) businessRef.current?.focus();
      else if (fieldErrors.message) messageRef.current?.focus();
      return;
    }

    setErrors({});
    setValidatedData(parsed.data);
    setStatusTone("success");
    setStatus(
      "¡Perfecto! Tu consulta está lista. Hacé clic en «Enviar por WhatsApp» para iniciar tu conversación con nosotros al instante.",
    );
  }

  function handleDirectWhatsApp() {
    const raw = validatedData ?? readFormValues();
    const url = buildWhatsAppUrl(raw);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="contact-section section-pad" id="contacto" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-heading">
          <SectionHeading
            eyebrow="EMPEZÁ HOY"
            number="09"
            title="Llevá tu marca al próximo nivel."
            titleId="contact-title"
            description="Contanos sobre tu negocio y te preparamos una propuesta clara, seria y pensada para ayudarte a crecer."
          />
          <span className="contact-heading__glyph" aria-hidden="true">
            ✳
          </span>
        </div>

        <div className="contact-layout">
          <div className="contact-aside">
            <p className="contact-aside__lead">
              Los grandes resultados empiezan con <span>una conversación.</span>
            </p>
            <p>
              Asesoramiento directo para profesionales, comercios y emprendedores
              que quieren dar un salto de imagen y generar más consultas.
            </p>

            <button
              type="button"
              className="whatsapp-cta-card"
              onClick={handleDirectWhatsApp}
            >
              <span className="whatsapp-cta-card__icon" aria-hidden="true">
                <MessageCircle size={20} />
              </span>
              <span className="whatsapp-cta-card__copy">
                <small>ATENCIÓN INMEDIATA</small>
                <strong>Hablar por WhatsApp</strong>
              </span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </button>

            <div className="contact-aside__channels">
              <div>
                <span>
                  <Mail size={15} aria-hidden="true" />
                </span>
                <div>
                  <small>ATENCIÓN PERSONALIZADA</small>
                  <strong>Respuesta rápida y directa</strong>
                </div>
              </div>
              <div>
                <span>
                  <MessageSquareText size={15} aria-hidden="true" />
                </span>
                <div>
                  <small>PROPUESTA A MEDIDA</small>
                  <strong>Asesoramiento sin compromiso</strong>
                </div>
              </div>
            </div>

            <div className="contact-aside__note">
              <span>COMPROMISO</span>
              <p>
                Cada proyecto se trabaja con seriedad, estética de primer nivel y
                foco total en los objetivos comerciales de tu negocio.
              </p>
            </div>
          </div>

          <form ref={formRef} className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__top">
              <span>SOLICITAR PROPUESTA</span>
              <span>
                01 <i>—</i> 05
              </span>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-name">
                  Tu nombre <span>*</span>
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="¿Cómo te llamás?"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  onChange={() => setErrors((prev) => ({ ...prev, name: undefined }))}
                />
                {errors.name ? (
                  <small className="field-error" id="contact-name-error">
                    {errors.name}
                  </small>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">
                  Correo electrónico <span>*</span>
                </label>
                <input
                  ref={emailRef}
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="nombre@ejemplo.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  onChange={() => setErrors((prev) => ({ ...prev, email: undefined }))}
                />
                {errors.email ? (
                  <small className="field-error" id="contact-email-error">
                    {errors.email}
                  </small>
                ) : null}
              </div>
            </div>

            <div className="form-row">
              <div className="form-field">
                <label htmlFor="contact-business">
                  Tu rubro o negocio <span>*</span>
                </label>
                <input
                  ref={businessRef}
                  id="contact-business"
                  name="businessType"
                  placeholder="Ej. estudio, comercio, restaurante"
                  aria-invalid={Boolean(errors.businessType)}
                  aria-describedby={errors.businessType ? "contact-business-error" : undefined}
                  onChange={() => setErrors((prev) => ({ ...prev, businessType: undefined }))}
                />
                {errors.businessType ? (
                  <small className="field-error" id="contact-business-error">
                    {errors.businessType}
                  </small>
                ) : null}
              </div>

              <div className="form-field">
                <label htmlFor="contact-service">¿Qué estás buscando?</label>
                <select
                  id="contact-service"
                  name="service"
                  value={selectedService}
                  onChange={(event) =>
                    setSelectedService(event.currentTarget.value as ContactValues["service"])
                  }
                >
                  {SERVICE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-field">
              <div className="form-field__label-line">
                <label htmlFor="contact-message">
                  Contanos tu objetivo <span>*</span>
                </label>
                <span>{messageLength} / 1200</span>
              </div>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={5}
                maxLength={1200}
                placeholder="¿Qué te gustaría lograr con tu nueva página web?"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                onChange={(event) => {
                  setMessageLength(event.currentTarget.value.length);
                  setErrors((prev) => ({ ...prev, message: undefined }));
                }}
              />
              {errors.message ? (
                <small className="field-error" id="contact-message-error">
                  {errors.message}
                </small>
              ) : null}
            </div>

            <div className="contact-form__actions">
              <button type="submit" className="btn-form-primary">
                Preparar consulta <ArrowUpRight size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="btn-form-whatsapp"
                onClick={handleDirectWhatsApp}
              >
                <MessageCircle size={15} aria-hidden="true" />
                Enviar por WhatsApp
              </button>
            </div>

            {status ? (
              <p
                className={`form-status${statusTone === "success" ? " is-success" : ""}`}
                role="status"
                aria-live="polite"
              >
                <Check size={14} aria-hidden="true" />
                <span>{status}</span>
              </p>
            ) : null}
          </form>
        </div>

        <div className="contact-disclaimer">
          <ShieldCheck size={15} aria-hidden="true" />
          <span>
            Tu información es confidencial y se usa únicamente para armar tu mensaje de consulta.
          </span>
        </div>
      </div>
    </section>
  );
}
