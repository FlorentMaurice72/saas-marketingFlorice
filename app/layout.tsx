import type { Metadata } from "next"
import { Inter, Space_Grotesk } from "next/font/google"
import "./globals.css"
import { Providers } from "./providers"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: {
    default: "GestionPark — Gérez vos boxs, garages et parkings",
    template: "%s | GestionPark",
  },
  description:
    "GestionPark est l'application de gestion pour propriétaires de boxs, garages, parkings et espaces de stockage. Plan interactif, suivi des loyers, alertes automatiques, bail signé en ligne.",
  keywords: [
    "gestion box stockage",
    "logiciel gestion garage",
    "gestion parking location",
    "suivi loyer box",
    "bail garage électronique",
  ],
  openGraph: {
    type: "website",
    title: "GestionPark — Votre parc de box. Enfin sous contrôle.",
    description:
      "Gérez vos locations, visualisez vos disponibilités, suivez vos loyers. L'application pensée pour les propriétaires de 5 à 100 unités.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="antialiased font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
