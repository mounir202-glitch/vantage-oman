import { useEffect } from "react";
import { AGENCY } from "../data/site";

export function formatPrice(price, language) {
  const number = new Intl.NumberFormat("en-US").format(price);
  return language === "ar" ? `${number} ر.ع.` : `OMR ${number}`;
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(value);
}

export function buildWhatsAppUrl(lines) {
  const text = lines.filter(Boolean).join("\n");
  const digits = AGENCY.phone.replace(/[^\d]/g, "");
  const base =
    digits.length >= 8 ? `https://wa.me/${digits}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(text)}`;
}

export function openWhatsApp(lines) {
  window.open(buildWhatsAppUrl(lines), "_blank", "noopener,noreferrer");
}

export function useSeo(title, description) {
  useEffect(() => {
    if (!title) return;
    document.title = title;
    const setMeta = (selector, attribute, value, content) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attribute, value);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };
    setMeta('meta[name="description"]', "name", "description", description);
    setMeta('meta[property="og:title"]', "property", "og:title", title);
    setMeta(
      'meta[property="og:description"]',
      "property",
      "og:description",
      description,
    );
  }, [title, description]);
}