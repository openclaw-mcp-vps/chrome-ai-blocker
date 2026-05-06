import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chrome AI Blocker — Block Unwanted AI Model Installations",
  description:
    "Prevent browsers from silently installing AI models. Track data usage and protect your privacy with Chrome AI Blocker."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="e3144597-a524-4880-ba65-73fc07f1e4a0"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
