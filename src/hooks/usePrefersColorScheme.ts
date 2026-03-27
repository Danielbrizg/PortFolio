import { useEffect, useState } from "react";

export function usePrefersColorScheme() {
  const [scheme, setScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const matcher = window.matchMedia("(prefers-color-scheme: dark)");
    const update = (event: MediaQueryListEvent) => {
      setScheme(event.matches ? "dark" : "light");
    };

    setScheme(matcher.matches ? "dark" : "light");
    matcher.addEventListener("change", update);

    return () => matcher.removeEventListener("change", update);
  }, []);

  return scheme;
}
