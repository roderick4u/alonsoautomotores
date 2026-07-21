import { Footer, Header } from "../../components/site";
import InventoryBrowser from "../../components/inventory-browser";

const vehicles = [
  { name: "Mitsubishi Canter", fullName: "Mitsubishi Canter (2004)", year: "2004", category: "CAMIÓN", details: "Un aliado confiable para el trabajo diario." },
  { name: "Mazda Titan Volquete", fullName: "Mazda Titan Volquete (2005)", year: "2005", category: "VOLQUETE", details: "Capacidad y fuerza para las tareas más exigentes." },
  { name: "Scania 124 400", fullName: "Scania 124 400 (1998)", year: "1998", category: "TRACTOCAMIÓN", details: "Potencia comprobada para grandes distancias." },
  { name: "Scania 124 470", fullName: "Scania 124 470 (2003)", year: "2003", category: "TRACTOCAMIÓN", details: "Rendimiento y robustez para mover tu negocio.", images: Array.from({ length: 16 }, (_, index) => `/scania-124-470/${String(index + 3).padStart(2, "0")}.jpg`) },
];

export default function Camiones() { return <><Header/><main className="min-h-screen bg-[#030303] px-5 py-14 sm:px-8 sm:py-20"><InventoryBrowser initialVehicles={vehicles} title="CAMIONES DISPONIBLES" description="Vehículos de trabajo listos para acompañar tus próximos desafíos."/></main><Footer/></>; }
