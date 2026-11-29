import { useEffect, useState } from "react";

export function parseHash(hash) {
  const raw = (hash || "").replace(/^#/, "") || "/";
  const [pathname, search = ""] = raw.split("?");
  return {
    path: pathname || "/",
    query: new URLSearchParams(search),
  };
}

export function navigate(path) {
  window.location.hash = path;
}

export function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash || "#/");

  useEffect(() => {
    const onChange = () => setHash(window.location.hash || "#/");
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  return parseHash(hash);
}
