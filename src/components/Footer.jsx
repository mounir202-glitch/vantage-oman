import Logo from "./Logo";
import { InstagramIcon, LinkedInIcon, MailIcon, PhoneIcon } from "./Icons";
import { AGENCY } from "../data/site";
import { useLanguage } from "../lib/i18n";

export default function Footer() {
  const { t, localize, language } = useLanguage();

  return (
    <footer className="bg-navy text-cream">
      <div className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo light />
            <p className="heading-font mt-5 text-2xl text-cream/90">
              {t("footer.tagline")}
            </p>
            <p className="mt-3 max-w-sm text-sm text-cream/60">
              {AGENCY.license}
            </p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
              {t("footer.explore")}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              <li><a className="hover:text-bronze" href="#/">{t("nav.home")}</a></li>
              <li><a className="hover:text-bronze" href="#/biens">{t("nav.properties")}</a></li>
              <li><a className="hover:text-bronze" href="#/contact">{t("nav.contact")}</a></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-bronze">
              {t("footer.contact")}
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-cream/75">
              <li className="flex items-start gap-2">
                <PhoneIcon size={16} className="mt-0.5 shrink-0 text-bronze" />
                <span dir="ltr">{AGENCY.phone}</span>
              </li>
              <li className="flex items-start gap-2">
                <MailIcon size={16} className="mt-0.5 shrink-0 text-bronze" />
                <span dir="ltr" className="break-all">{AGENCY.email}</span>
              </li>
              <li>{localize(AGENCY.address)}</li>
            </ul>
            <div className="mt-5 flex gap-3">
              <a
                href={AGENCY.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label={t("contact.instagram")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/80 hover:border-bronze hover:text-bronze"
              >
                <InstagramIcon size={17} />
              </a>
              <a
                href={AGENCY.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={t("contact.linkedin")}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/25 text-cream/80 hover:border-bronze hover:text-bronze"
              >
                <LinkedInIcon size={17} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/55 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl leading-relaxed">{t("footer.disclaimer")}</p>
          <p dir={language === "ar" ? "rtl" : "ltr"}>
            © {new Date().getFullYear()} Vantage. {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}
