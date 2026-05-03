import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cloud Suspension Preventer — Monitor & Protect Your Cloud Accounts",
  description: "Tracks billing, compliance, and usage patterns across AWS, GCP, and Azure to predict and prevent account suspensions."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="82c56419-0890-429d-b4b4-bbbaaaef604b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
