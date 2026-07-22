"use client";

import { useMemo, useState } from "react";
import VehicleCard from "./vehicle-card";
import { WHATSAPP } from "./site";

export default function InventoryBrowser({ initialVehicles, title, description }) {
  const [query, setQuery] = useState("");
  const [year, setYear] = useState("todos");
  const years = useMemo(() => [...new Set(initialVehicles.map((vehicle) => vehicle.year))].sort((a, b) => Number(b) - Number(a)), [initialVehicles]);
  const filteredVehicles = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return initialVehicles.filter((vehicle) => {
      const searchable = [vehicle.name, vehicle.fullName, vehicle.category, vehicle.details].join(" ").toLowerCase();
      const matchesQuery = !normalizedQuery || searchable.includes(normalizedQuery);
      const matchesYear = year === "todos" || vehicle.year === year;
      return matchesQuery && matchesYear;
    });
  }, [initialVehicles, query, year]);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-title text-6xl sm:text-8xl">{title}</h1>
          <p className="mt-5 max-w-2xl text-white/65">{description}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-coolvetica text-sm text-[#e4161c]">¿BUSCÁS ALGO ESPECIAL?</p>
          <p className="mt-1 text-sm text-white/65">Importamos el vehículo o camión que quieras. Contanos qué estás buscando.</p>
        </div>
        <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="font-coolvetica whitespace-nowrap text-xs text-white underline decoration-[#e4161c] decoration-2 underline-offset-4 hover:text-[#e4161c]">CONSULTAR IMPORTACIÓN →</a>
      </div>

      <div className="mt-8 grid gap-3 rounded-2xl border border-white/10 bg-[#101010] p-4 sm:grid-cols-[1fr_auto_auto] sm:items-center">
        <label className="sr-only" htmlFor="vehicle-search">Buscar vehículo</label>
        <input id="vehicle-search" value={query} onChange={(event) => setQuery(event.target.value)} type="search" placeholder="Buscar por marca o modelo" className="min-h-11 rounded-xl border border-white/15 bg-[#030303] px-4 text-sm text-white outline-none placeholder:text-white/45 focus:border-[#e4161c] focus:ring-2 focus:ring-[#e4161c]/30" />
        <label className="sr-only" htmlFor="vehicle-year">Filtrar por año</label>
        <select id="vehicle-year" value={year} onChange={(event) => setYear(event.target.value)} className="min-h-11 rounded-xl border border-white/15 bg-[#030303] px-4 text-sm text-white outline-none focus:border-[#e4161c] focus:ring-2 focus:ring-[#e4161c]/30">
          <option value="todos">Todos los años</option>
          {years.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
        <p className="text-sm text-white/60" aria-live="polite">{filteredVehicles.length} {filteredVehicles.length === 1 ? "unidad" : "unidades"}</p>
      </div>

      {filteredVehicles.length > 0 ? (
        <div className="mt-10 grid gap-7 md:grid-cols-2">
          {filteredVehicles.map((vehicle) => <VehicleCard key={vehicle.name} vehicle={vehicle} />)}
        </div>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-white/20 px-6 py-16 text-center">
          <p className="font-coolvetica text-lg text-white">No encontramos unidades con esos filtros.</p>
          <button type="button" onClick={() => { setQuery(""); setYear("todos"); }} className="mt-5 rounded-full border border-[#e4161c] px-5 py-2 text-sm text-[#e4161c] transition hover:bg-[#e4161c] hover:text-white">Limpiar filtros</button>
        </div>
      )}
    </div>
  );
}
