import { Figure } from "./Figure";
import { useState, useEffect, type ReactNode } from "react";
import { ThemeSwitch, type Theme } from "../src";

export function Page({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("system");
  useEffect(() => {
    document.documentElement.dataset.irisTheme = theme;
    return () => {
      delete document.documentElement.dataset.irisTheme;
    };
  }, [theme]);
  return (
    <main className="catalog">
      <header>
        <h1>
          <svg
            width="52"
            height="52"
            viewBox="-200 -200 400 400"
            aria-hidden="true"
          >
            <Figure count={24} width={6} />
          </svg>
          Iris <code>@auspices/iris</code>
        </h1>
        <ThemeSwitch value={theme} onValueChange={setTheme} />
      </header>
      {children}
    </main>
  );
}
