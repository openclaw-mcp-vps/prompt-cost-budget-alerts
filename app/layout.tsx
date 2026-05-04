import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PromptGuard – AI Budget Alerts Before You Overspend",
  description:
    "Monitor OpenAI and Anthropic API costs in real-time. Set budgets and get email or webhook alerts before hitting your spending limits."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="7e7a65d1-bffa-4268-ad98-0a0557aefd6c"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
