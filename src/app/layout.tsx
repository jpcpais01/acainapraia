import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://acaidapraia.vercel.app"),
  title: "Açaí da Praia | Premium Beach Bar",
  description: "O sabor genuíno do Amazonas com a brisa do Atlântico. Delicie-se com as nossas taças de açaí artesanais, smoothies frescos e um ambiente boho único à beira-mar.",

  keywords: ["Açaí", "Beach Bar", "Açaí da Praia", "Algarve", "Portugal", "Comida Saudável", "Smoothies", "Estilo de vida", "Boho"],
  openGraph: {
    title: "Açaí da Praia | Premium Beach Bar",
    description: "Taças de açaí artesanais e smoothies premium na praia. 100% natural, fresco e energético.",
    images: [{ url: "/images/hero_beach_acai.png", width: 1200, height: 630, alt: "Açaí da Praia Beach Bar" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-PT"
      className={`${playfair.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-sand-light text-acai-dark">
        {children}
      </body>
    </html>
  );
}

