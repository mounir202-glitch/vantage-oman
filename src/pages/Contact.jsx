import Reveal from "../components/Reveal";
import WhatsAppForm from "../components/WhatsAppForm";
import {
  ClockIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "../components/Icons";
import { AGENCY, SEO } from "../data/site";
import { useSeo } from "../lib/format";
import { useLanguage } from "../lib/i18n";

export default function Contact() {
  const { t, localize, language } = useLanguage();
  const meta = SEO.contact[language];
  useSeo(meta.title, meta.description);

  const details = [
    {
      icon: <PinIcon size={20} />,
      label: t("contact.office"),
      value: localize(AGENCY.address),
    },
    {
      icon: <ClockIcon size={20} />,
      label: t("contact.hours"),
      value: localize(AGENCY.hours),
    },
    {
      icon: <PhoneIcon size={20} />,
      label: t("contact.call"),
      value: AGENCY.phone,
      ltr: true,
    },
    {
      icon: <MailIcon size={20} />,
      label: t("contact.emailLabel"),
      value: AGENCY.email,
      ltr: true,
    },
  ];

  return (
    <main id="main" className="pt-[72px]">
      <div className="border-b border-stone bg-white">
        <div className="mx-auto max-w-[1280px] px-5 py-10 md:px-8 md:py-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-bronze-dark">
            Vantage · {t("nav.contact")}
          </p>
          <h1 className="heading-font mt-2 text-4xl text-navy md:text-5xl">
            {t("contact.title")}
          </h1>
          <p className="mt-3 max-w-2xl text-ink/65">{t("contact.subtitle")}</p>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-12 md:grid-cols-[1.1fr_0.9fr] md:px-8 md:py-16">
        <Reveal>
          <div className="rounded-lg border border-stone bg-white p-6 shadow-soft md:p-8">
            <h2 className="heading-font text-3xl text-navy">
              {t("contact.formTitle")}
            </h2>
            <div className="mt-6">
              <WhatsAppForm variant="contact" />
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-4">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex gap-4 rounded-lg border border-stone bg-white p-5"
              >
                <span className="mt-0.5 text-bronze-dark">{detail.icon}</span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
                    {detail.label}
                  </p>
                  <p
                    dir={detail.ltr ? "ltr" : undefined}
                    className="mt-1 break-words text-navy"
                  >
                    {detail.value}
                  </p>
                </div>
              </div>
            ))}
            <div className="rounded-lg border border-stone bg-white p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink/50">
                {t("contact.social")}
              </p>
              <div className="mt-3 flex gap-3">
                <a
                  href={AGENCY.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-stone px-4 text-sm text-navy hover:border-bronze"
                >
                  <InstagramIcon size={17} />
                  {t("contact.instagram")}
                </a>
                <a
                  href={AGENCY.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-sm border border-stone px-4 text-sm text-navy hover:border-bronze"
                >
                  <LinkedInIcon size={17} />
                  {t("contact.linkedin")}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
