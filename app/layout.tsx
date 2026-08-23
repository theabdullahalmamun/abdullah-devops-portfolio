import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://devops-portfolio-demos.imtiazalmamun.chatgpt.site"),
  title: "Abdullah Al Mamun | DevOps & Cloud",
  description: "DevOps and cloud portfolio of Abdullah Al Mamun — automation, containers, CI/CD and reliable infrastructure.",
  openGraph: {
    title: "Abdullah Al Mamun | DevOps & Cloud",
    description: "Automation, containers, CI/CD and reliable infrastructure.",
    type: "website",
    images: [{ url: "/og.png", width: 1536, height: 864, alt: "Abdullah Al Mamun — DevOps, Cloud and Automation" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdullah Al Mamun | DevOps & Cloud",
    description: "Automation, containers, CI/CD and reliable infrastructure.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
