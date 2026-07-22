import { Footer, Header } from "../../components/site";
import InventoryBrowser from "../../components/inventory-browser";

export const metadata = {
  title: "Vehículos en venta",
  description: "Camionetas y SUV disponibles en Alonso Automotores, Paraguay.",
  alternates: { canonical: "/autos" },
  openGraph: {
    title: "Vehículos en venta | Alonso Automotores",
    description: "Camionetas y SUV disponibles en Alonso Automotores.",
    url: "/autos",
    images: ["/trailblazer/01-frente.webp"],
  },
};

const vehicles = [
  {
    name: "Chevrolet Trailblazer LTZ",
    fullName: "Chevrolet Trailblazer LTZ (2018) 4x4",
    year: "2018",
    category: "CAMIONETA · 4X4",
    status: "Disponible",
    details: "Marca: CHEVROLET\nModelo: TRAILBLAZER LTZ\nAño: 2018\nTipo: CAMIONETA\nMotor: 2.8 CC (Duramax Turbo Diesel 200 HP)\nTransmisión: Automática\nLlantas: Aro 18\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos\nAsientos en cuero\n3era filas de asientos",
    images: [
      "/trailblazer/01-frente.webp",
      "/trailblazer/02-frontal.webp",
      "/trailblazer/03-lateral.webp",
      "/trailblazer/04-frontal-lateral.webp",
      "/trailblazer/05-trasera.webp",
      "/trailblazer/06-trasera-lateral.webp",
      "/trailblazer/07-trasera-tres-cuartos.webp",
    ],
  },
  {
    name: "Kia Sportage",
    fullName: "KIA SPORTAGE (2011) 4x2",
    year: "2011",
    category: "SUV · 4X2",
    status: "Disponible",
    details: "Marca: KIA\nModelo: SPORTAGE\nAño: 2011\nTipo: SUV (4X2)\nMotor: 2.0 CC\nTransmisión: Automática\nLlantas: Aro 17\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos\nDoble techo solar",
    images: [
      "/kia/01-trasera.webp",
      "/kia/02-frontal.webp",
      "/kia/03-lateral.webp",
      "/kia/04-frontal.webp",
    ],
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Vehículos disponibles en Alonso Automotores",
  itemListElement: vehicles.map((vehicle, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Vehicle",
      name: vehicle.fullName,
      brand: vehicle.details.split("\n")[0].replace("Marca: ", ""),
      model: vehicle.name,
      vehicleModelDate: vehicle.year,
      url: "https://alonsoautomotores.com.py/autos",
    },
  })),
};

export default function Autos() {
  return (
    <>
      <Header />
      <main id="contenido" className="min-h-screen bg-[#030303] px-5 py-14 sm:px-8 sm:py-20">
        <InventoryBrowser
          initialVehicles={vehicles}
          title="VEHICULOS DISPONIBLES"
          description="Elegí tu próximo vehículo. Para consultar detalles, precio y disponibilidad, escribinos directamente."
        />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
