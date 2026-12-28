import type { Metadata } from "next";
import { Atkinson_Hyperlegible_Next, JetBrains_Mono, Literata } from "next/font/google";
import { AppShell } from "@/components/layout/app-shell";
import { themeScript } from "@/components/layout/theme-toggle";
import "./globals.css";

// Fonts chosen for long reading sessions — see docs/design/design-system.md (ADR-0004).
const atkinson = Atkinson_Hyperlegible_Next({ variable: "--font-atkinson", subsets: ["latin"] });
const literata = Literata({ variable: "--font-literata", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lakshaved",
  description: "Structured, test-driven upskilling for engineers.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${atkinson.variable} ${literata.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full font-sans">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
