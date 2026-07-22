import { Footer, Header } from "../../components/site";
import InventoryBrowser from "../../components/inventory-browser";

export const metadata = {
  title: "Camiones en venta",
  description: "Camiones y tractocamiones disponibles en Alonso Automotores, Paraguay.",
  alternates: { canonical: "/camiones" },
  openGraph: {
    title: "Camiones en venta | Alonso Automotores",
    description: "Camiones y tractocamiones disponibles en Alonso Automotores.",
    url: "/camiones",
    images: ["/scania-124-400/01.webp"],
  },
};

const vehicles = [
  {
    name: "Mitsubishi Canter",
    fullName: "Mitsubishi Canter (2003)",
    year: "2003",
    category: "CAMIÓN",
    status: "Vendido",
    details: "Marca: MITSUBISHI\nModelo: CANTER\nAño: 2003\nTipo: CAMIÓN\nMotor: 4.9 CC (4M51)\nTransmisión: Manual\nLlantas: Aro 16\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos\nCabina ancha\nChasis largo\nCarrocería c/costado rebatible",
    images: Array.from({ length: 4 }, (_, index) => "/mitsubishi-canter/" + String(index + 1).padStart(2, "0") + ".webp"),
  },
  {
    name: "Mazda Titan Volquete",
    fullName: "Mazda Titan Volquete (2005)",
    year: "2005",
    category: "VOLQUETE",
    status: "Disponible",
    details: "Marca: MAZDA\nModelo: TITAN\nAño: 2005\nTipo: VOLQUETE\nMotor: 4.9 CC\nTransmisión: Manual\nLlantas: Aro 16\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos",
    images: Array.from({ length: 8 }, (_, index) => "/mazda-titan/" + String(index + 1).padStart(2, "0") + ".webp"),
  },
  {
    name: "Scania 124 400",
    fullName: "Scania 124 400 (1998)",
    year: "1998",
    category: "CAMIÓN EN CHASSIS",
    status: "Disponible",
    details: "Marca: SCANIA\nModelo: 124 400\nAño: 1998\nTipo: CAMION EN CHASSIS\nMotor: 11.7 CC (DSC12 400 HP)\nTransmisión: Manual 3-3\nLlantas: Aro 22.5\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos",
    images: Array.from({ length: 11 }, (_, index) => "/scania-124-400/" + String(index + 1).padStart(2, "0") + ".webp"),
  },
  {
    name: "Scania 124 470",
    fullName: "Scania 124 470 (2003)",
    year: "2003",
    category: "TRACTOCAMIÓN",
    status: "Disponible",
    details: "Marca: SCANIA\nModelo: 124 470\nAño: 2003\nTipo: TRACTOCAMIÓN\nMotor: 11.7 CC (DT12 470 HP HPI)\nTransmisión: Manual\nLlantas: Aro 22.5\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos",
    images: Array.from({ length: 16 }, (_, index) => "/scania-124-470/" + String(index + 3).padStart(2, "0") + ".webp"),
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Camiones disponibles en Alonso Automotores",
  itemListElement: vehicles.map((vehicle, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Vehicle",
      name: vehicle.fullName,
      brand: vehicle.details.split("\n")[0].replace("Marca: ", ""),
      model: vehicle.name,
      vehicleModelDate: vehicle.year,
      url: "https://alonsoautomotores.com.py/camiones",
    },
  })),
};

export default function Camiones() {
  return (
    <>
      <Header />
      <main id="contenido" className="min-h-screen bg-[#030303] px-5 py-14 sm:px-8 sm:py-20">
        <InventoryBrowser
          initialVehicles={vehicles}
          title="CAMIONES DISPONIBLES"
          description="Vehículos de trabajo listos para acompañar tus próximos desafíos. Consultá precio y disponibilidad."
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
