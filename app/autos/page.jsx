import { Footer, Header } from "../../components/site";
import InventoryBrowser from "../../components/inventory-browser";

const vehicles = [
  { name: "Chevrolet Trailblazer LTZ", fullName: "Chevrolet Trailblazer LTZ (2018/19) 4x4", year: "2018 / 2019", category: "SUV · 4X4", details: "Potencia, espacio y confort para llegar más lejos.", images: ["/trailblazer/01-frente.jpg", "/trailblazer/02-frontal.jpg", "/trailblazer/03-lateral.jpg", "/trailblazer/04-frontal-lateral.jpg", "/trailblazer/05-trasera.jpg", "/trailblazer/06-trasera-lateral.jpg", "/trailblazer/07-trasera-tres-cuartos.jpg"] },
  { name: "Kia Sportage", fullName: "KIA SPORTAGE (2011) 4x2", year: "2011", category: "SUV · 4X2", details: "Diseño, comodidad y versatilidad para todos los días.", images: ["/kia/01-trasera.jpg", "/kia/02-frontal.jpg", "/kia/03-lateral.jpg", "/kia/04-frontal.jpg"] },
];

export default function Autos() { return <><Header/><main className="min-h-screen bg-[#030303] px-5 py-14 sm:px-8 sm:py-20"><InventoryBrowser initialVehicles={vehicles} title="VEHICULOS DISPONIBLES" description="Elegí tu próximo vehículo. Para consultar detalles y disponibilidad, escribinos directamente."/></main><Footer/></>; }
