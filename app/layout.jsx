import { FloatingWhatsapp, MAPS_URL } from "../components/site";
import "./globals.css";

const siteUrl = "https://alonsoautomotores.com.py";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alonso Automotores | Vehículos y camiones en Paraguay",
    template: "%s | Alonso Automotores",
  },
  description: "Venta de vehículos, camionetas y camiones en Coronel Bogado, Paraguay.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_PY",
    siteName: "Alonso Automotores",
    title: "Alonso Automotores | Vehículos y camiones en Paraguay",
    description: "Encontrá tu próximo vehículo o camión en Alonso Automotores.",
    url: siteUrl,
    images: [{ url: "/hero-alonso.webp", width: 2400, height: 1187, alt: "Chevrolet Trailblazer roja de Alonso Automotores" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alonso Automotores | Vehículos y camiones en Paraguay",
    description: "Vehículos y camiones disponibles en Alonso Automotores.",
    images: ["/hero-alonso.webp"],
  },
  icons: { icon: "/logo-alonso-mini.svg" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#030303",
};

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "AutomotiveBusiness",
  name: "Alonso Automotores",
  description: "Venta de vehículos, camionetas y camiones en Paraguay.",
  url: siteUrl,
  logo: `${siteUrl}/logo-alonso.png`,
  image: `${siteUrl}/hero-alonso.webp`,
  telephone: "+595985748555",
  email: "alonsoautos@hotmail.com",
  hasMap: MAPS_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Ruta 1 Km 324, Antequera",
    addressLocality: "Coronel Bogado",
    addressCountry: "PY",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -27.1835049,
    longitude: -56.2167934,
  },
  sameAs: [
    "https://www.instagram.com/automotoresalonso/",
    "https://www.tiktok.com/@alonso.automotores",
    "https://www.facebook.com/alonso.automotores",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
        <FloatingWhatsapp />
        {children}
      </body>
    </html>
  );
}
