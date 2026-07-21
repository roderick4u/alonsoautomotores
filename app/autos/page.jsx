import { Footer, Header } from "../../components/site";
import InventoryBrowser from "../../components/inventory-browser";

const vehicles = [
  {
    name: "Chevrolet Trailblazer LTZ",
    fullName: "Chevrolet Trailblazer LTZ (2018) 4x4",
    year: "2018",
    category: "CAMIONETA · 4X4",
    details: "Marca: CHEVROLET\nModelo: TRAILBLAZER LTZ\nAño: 2018\nTipo: CAMIONETA\nMotor: 2.8 CC (Duramax Turbo Diesel 200 HP)\nTransmisión: Automática\nLlantas: Aro 18\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos\nAsientos en cuero\n3era filas de asientos",
    images: [
      "/trailblazer/01-frente.jpg",
      "/trailblazer/02-frontal.jpg",
      "/trailblazer/03-lateral.jpg",
      "/trailblazer/04-frontal-lateral.jpg",
      "/trailblazer/05-trasera.jpg",
      "/trailblazer/06-trasera-lateral.jpg",
      "/trailblazer/07-trasera-tres-cuartos.jpg",
    ],
  },
  {
    name: "Kia Sportage",
    fullName: "KIA SPORTAGE (2011) 4x2",
    year: "2011",
    category: "SUV · 4X2",
    details: "Marca: KIA\nModelo: SPORTAGE\nAño: 2011\nTipo: SUV (4X2)\nMotor: 2.0 CC\nTransmisión: Automática\nLlantas: Aro 17\nDirección hidráulica\nAire acondicionado\nLevanta vidrios eléctricos\nDoble techo solar",
    images: [
      "/kia/01-trasera.jpg",
      "/kia/02-frontal.jpg",
      "/kia/03-lateral.jpg",
      "/kia/04-frontal.jpg",
    ],
  },
];

export default function Autos() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#030303] px-5 py-14 sm:px-8 sm:py-20">
        <InventoryBrowser
          initialVehicles={vehicles}
          title="VEHICULOS DISPONIBLES"
          description="Elegí tu próximo vehículo. Para consultar detalles y disponibilidad, escribinos directamente."
        />
      </main>
      <Footer />
    </>
  );
}
