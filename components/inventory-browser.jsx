"use client";

import VehicleCard from "./vehicle-card";
import { WhatsappIcon, WHATSAPP } from "./site";

export default function InventoryBrowser({ initialVehicles, title, description }) {
  return <div className="mx-auto max-w-7xl"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><h1 className="font-title text-6xl sm:text-8xl">{title}</h1><p className="mt-5 max-w-2xl text-white/65">{description}</p></div><a href={WHATSAPP} target="_blank" rel="noreferrer" className="action-button inline-flex items-center justify-center gap-2 rounded-full border border-[#e4161c]/70 bg-[#e4161c] px-5 py-3 text-center text-xs font-bold tracking-[.08em] text-white hover:bg-white hover:text-black"><WhatsappIcon className="h-4 w-4"/> IMPORTÁ TU VEHÍCULO</a></div><div className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between"><div><p className="font-coolvetica text-sm text-[#e4161c]">¿BUSCÁS ALGO ESPECIAL?</p><p className="mt-1 text-sm text-white/65">Importamos el vehículo o camión que quieras. Contanos qué estás buscando.</p></div><a href={WHATSAPP} target="_blank" rel="noreferrer" className="font-coolvetica whitespace-nowrap text-xs text-white underline decoration-[#e4161c] decoration-2 underline-offset-4 hover:text-[#e4161c]">CONSULTAR IMPORTACIÓN →</a></div><div className="mt-12 grid gap-7 md:grid-cols-2">{initialVehicles.map((vehicle) => <VehicleCard key={vehicle.name} vehicle={vehicle}/>)}</div></div>;
}
