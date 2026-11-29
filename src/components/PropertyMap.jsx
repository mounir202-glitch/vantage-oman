import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { formatPrice } from "../lib/format";
import { useLanguage } from "../lib/i18n";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char],
  );
}

function createIcon(active) {
  return L.divIcon({
    className: "vantage-pin-wrap",
    html: `<span class="vantage-pin${active ? " is-active" : ""}"><span class="vantage-pin-dot"></span></span>`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -34],
  });
}

export default function PropertyMap({ properties, selectedId, onSelect }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const markersRef = useRef([]);
  const { language, l, localize } = useLanguage();

  useEffect(() => {
    const map = L.map(containerRef.current, {
      scrollWheelZoom: false,
      attributionControl: true,
    }).setView([23.6, 58.2], 6);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    mapRef.current = map;
    const timer = window.setTimeout(() => map.invalidateSize(), 120);
    return () => {
      window.clearTimeout(timer);
      map.remove();
      mapRef.current = null;
      markersRef.current = [];
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = properties.map((property) => {
      const marker = L.marker([property.lat, property.lng], {
        icon: createIcon(false),
        title: localize(property.title),
      }).addTo(map);

      const popup = `
        <div dir="ltr" class="vantage-popup">
          <strong>${escapeHtml(localize(property.title))}</strong>
          <span>${escapeHtml(l("zone", property.zone))}</span>
          <span>${escapeHtml(formatPrice(property.price, language))}</span>
          <a href="#/bien/${escapeHtml(property.slug)}">${escapeHtml(
            language === "ar" ? "عرض العقار" : "View property",
          )} &rarr;</a>
        </div>`;
      marker.bindPopup(popup);
      marker.on("click", () => onSelect?.(property.id));
      return marker;
    });

    if (properties.length) {
      const bounds = L.latLngBounds(properties.map((p) => [p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 12 });
    }
  }, [properties, language, l, localize, onSelect]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedId) return;
    const property = properties.find((item) => item.id === selectedId);
    if (!property) return;
    map.panTo([property.lat, property.lng], { animate: true, duration: 0.45 });
    markersRef.current.forEach((marker, index) => {
      marker.setIcon(createIcon(properties[index].id === selectedId));
    });
  }, [selectedId, properties]);

  return (
    <div
      ref={containerRef}
      dir="ltr"
      className="h-[420px] w-full rounded-lg border border-stone bg-stone md:h-[620px]"
      role="application"
      aria-label="OpenStreetMap"
    />
  );
}
