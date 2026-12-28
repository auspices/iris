import "@auspices/iris/styles.css";
import { Toaster } from "@auspices/iris";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-iris-size="small">
      <body
        style={{
          color: "var(--iris-primary)",
          background: "var(--iris-background)",
          fontFamily: "var(--iris-font)",
          margin: "clamp(12px,3vw,24px)",
        }}
      >
        <Toaster>{children}</Toaster>
      </body>
    </html>
  );
}
