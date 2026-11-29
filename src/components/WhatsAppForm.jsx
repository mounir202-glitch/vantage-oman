import { useState } from "react";
import { WhatsAppIcon } from "./Icons";
import { AGENCY } from "../data/site";
import { openWhatsApp } from "../lib/format";
import { useLanguage } from "../lib/i18n";

export default function WhatsAppForm({ variant = "visit", reference }) {
  const { t, language } = useLanguage();
  const [values, setValues] = useState({});
  const [sent, setSent] = useState(false);
  const isVisit = variant === "visit";

  const fields = isVisit
    ? [
        { key: "name", label: "detail.name", type: "text", autoComplete: "name" },
        { key: "phone", label: "detail.phone", type: "tel", autoComplete: "tel" },
        { key: "date", label: "detail.date", type: "date" },
        {
          key: "message",
          label: "detail.message",
          type: "textarea",
          placeholder: "detail.messagePlaceholder",
        },
      ]
    : [
        { key: "name", label: "contact.name", type: "text", autoComplete: "name" },
        { key: "phone", label: "contact.phone", type: "tel", autoComplete: "tel" },
        { key: "email", label: "contact.email", type: "email", autoComplete: "email" },
        { key: "subject", label: "contact.subject", type: "text" },
        {
          key: "message",
          label: "contact.message",
          type: "textarea",
          placeholder: "detail.messagePlaceholder",
        },
      ];

  const submit = (event) => {
    event.preventDefault();
    const labels =
      language === "ar"
        ? {
            subject: isVisit ? "طلب زيارة" : "رسالة من موقع فانتيج",
            ref: "العقار",
            name: "الاسم",
            phone: "الهاتف",
            email: "البريد الإلكتروني",
            date: "التاريخ المفضل",
            message: "الرسالة",
            topic: "الموضوع",
          }
        : {
            subject: isVisit ? "Viewing request" : "Message from Vantage website",
            ref: "Property",
            name: "Name",
            phone: "Phone",
            email: "Email",
            date: "Preferred date",
            message: "Message",
            topic: "Subject",
          };

    const lines = [
      labels.subject,
      isVisit ? `${labels.ref}: ${reference}` : "",
      `${labels.name}: ${values.name ?? ""}`,
      `${labels.phone}: ${values.phone ?? ""}`,
      !isVisit && values.email ? `${labels.email}: ${values.email}` : "",
      !isVisit && values.subject ? `${labels.topic}: ${values.subject}` : "",
      isVisit && values.date ? `${labels.date}: ${values.date}` : "",
      values.message ? `${labels.message}: ${values.message}` : "",
      `Vantage — ${AGENCY.phone}`,
    ];
    openWhatsApp(lines);
    setSent(true);
  };

  const inputClass =
    "min-h-12 w-full rounded-sm border border-stone bg-white px-3.5 py-2.5 text-base text-navy placeholder:text-ink/40 focus:border-bronze focus:outline-none";

  return (
    <form onSubmit={submit} className="grid gap-4">
      {fields.map((field) => (
        <label key={field.key} className="block">
          <span className="mb-1.5 block text-sm font-medium">
            {t(field.label)}
          </span>
          {field.type === "textarea" ? (
            <textarea
              required
              rows={4}
              name={field.key}
              value={values[field.key] ?? ""}
              placeholder={t(field.placeholder)}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  [field.key]: event.target.value,
                }))
              }
              className={`${inputClass} resize-y`}
            />
          ) : (
            <input
              required
              type={field.type}
              name={field.key}
              min={field.type === "date" ? new Date().toISOString().slice(0, 10) : undefined}
              autoComplete={field.autoComplete}
              value={values[field.key] ?? ""}
              onChange={(event) =>
                setValues((current) => ({
                  ...current,
                  [field.key]: event.target.value,
                }))
              }
              className={inputClass}
            />
          )}
        </label>
      ))}
      <button
        type="submit"
        className="flex min-h-12 items-center justify-center gap-2 rounded-sm bg-bronze px-6 text-sm font-semibold text-white transition-colors hover:bg-bronze-dark"
      >
        <WhatsAppIcon size={18} />
        {t(isVisit ? "detail.send" : "contact.send")}
      </button>
      <p className="text-xs text-ink/55" aria-live="polite">
        {sent ? t("contact.note") : "\u00a0"}
      </p>
    </form>
  );
}
