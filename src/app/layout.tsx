import type { Metadata } from "next";
import { MotionProvider } from "@/components/motion/motion-provider";
import "./globals.css";

const title = "Actionpackd Boutique Agents";
const description =
  "Your boutique, answering customers 24 hours. Agents reply on WhatsApp, share new arrivals, send payment links, and remind customers about pickup.";

export const metadata: Metadata = {
  title: {
    default: title,
    template: "%s · Actionpackd",
  },
  description,
  applicationName: "Actionpackd",
  authors: [{ name: "Actionpackd" }],
  creator: "Actionpackd",
  openGraph: {
    type: "website",
    locale: "en",
    siteName: "Actionpackd",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
