"use client";

import { useEffect, useState } from "react";
import { WhatsappIcon, whatsappLink } from "./site";

function Arrow({ direction = "right" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={"h-5 w-5 " + (direction === "left" ? "rotate-180" : "")} aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>;
}

function Gallery({ vehicle }) {
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const total = vehicle.images.length;
  const show = (index) => { setActive((index + total) % total); setIsOpen(true); };
  const previous = () => setActive((current) => (current - 1 + total) % total);
  const next = () => setActive((current) => (current + 1) % total);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "ArrowLeft") previous();
      if (event.key === "ArrowRight") next();
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const moveImage = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    setPointer({
      x: (event.clientX - bounds.left) / bounds.width - 0.5,
      y: (event.clientY - bounds.top) / bounds.height - 0.5,
    });
  };

  return (
    <>
      <div className="bg-[#0a0a0a]">
        <div className="relative h-72 overflow-hidden sm:h-80" onMouseMove={moveImage} onMouseLeave={() => setPointer({ x: 0, y: 0 })}>
          <button type="button" onClick={() => setIsOpen(true)} className="block h-full w-full cursor-zoom-in" aria-label={"Ampliar fotos de " + vehicle.name}>
            <img
              src={vehicle.images[active]}
              alt={vehicle.name + " - foto " + (active + 1)}
              className="h-full w-full object-cover transition-transform duration-500"
              style={{ transform: "scale(1.035) translate(" + pointer.x * 10 + "px, " + pointer.y * 10 + "px)" }}
            />
          </button>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
          <span className="absolute bottom-4 left-4 rounded-full bg-[#e4161c] px-3 py-1 text-xs font-extrabold tracking-widest">{vehicle.year}</span>
          <span className="absolute right-4 top-4 rounded-full bg-black/65 px-3 py-1 text-xs font-bold">{active + 1} / {total}</span>
          {total > 1 && (
            <>
              <button type="button" onClick={previous} className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition hover:bg-[#e4161c]" aria-label="Foto anterior"><Arrow direction="left" /></button>
              <button type="button" onClick={next} className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition hover:bg-[#e4161c]" aria-label="Foto siguiente"><Arrow /></button>
            </>
          )}
        </div>
        <div className="grid gap-1 border-t border-white/10" style={{ gridTemplateColumns: "repeat(" + Math.min(total, 4) + ", minmax(0, 1fr))" }}>
          {vehicle.images.map((image, index) => (
            <button type="button" key={image} onClick={() => show(index)} className={"h-20 overflow-hidden " + (active === index ? "ring-2 ring-inset ring-[#e4161c]" : "opacity-65 hover:opacity-100")} aria-label={"Ver foto " + (index + 1)}>
              <img src={image} alt="" className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      </div>
      {isOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label={"Galería de " + vehicle.name} onClick={() => setIsOpen(false)}>
          <button type="button" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-2xl hover:bg-[#e4161c]" onClick={() => setIsOpen(false)} aria-label="Cerrar galería">×</button>
          <button type="button" onClick={(event) => { event.stopPropagation(); previous(); }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-[#e4161c] sm:left-8" aria-label="Foto anterior"><Arrow direction="left" /></button>
          <img src={vehicle.images[active]} alt={vehicle.name + " ampliada, foto " + (active + 1)} className="max-h-[88vh] max-w-[82vw] object-contain" onClick={(event) => event.stopPropagation()} />
          <button type="button" onClick={(event) => { event.stopPropagation(); next(); }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-[#e4161c] sm:right-8" aria-label="Foto siguiente"><Arrow /></button>
          <p className="absolute bottom-5 text-sm text-white/70">{active + 1} de {total} · Usá las flechas del teclado</p>
        </div>
      )}
    </>
  );
}

export default function VehicleCard({ vehicle }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-white/10 bg-white/[.045] shadow-2xl shadow-black/40">
      {vehicle.images?.length ? (
        <Gallery vehicle={vehicle} />
      ) : (
        <div className="flex h-64 flex-col items-center justify-center bg-[#111] p-6 text-center sm:h-72">
          <svg viewBox="0 0 96 48" fill="none" stroke="currentColor" strokeWidth="3" className="w-24 text-white/40" aria-hidden="true"><path d="M9 34h78M15 34l5-15h48l13 15M27 34a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm57 0a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM24 19l8-9h25l11 9" /></svg>
          <p className="mt-5 text-xs font-bold tracking-[.22em] text-white/50">IMAGEN PRÓXIMAMENTE</p>
          <span className="mt-4 rounded-full bg-[#e4161c] px-3 py-1 text-xs font-extrabold tracking-widest">{vehicle.year}</span>
        </div>
      )}
      <div className="p-6">
        <p className="mb-2 text-xs font-bold tracking-[.2em] text-[#e4161c]">{vehicle.category}</p>
        <h2 className="font-title text-3xl leading-none sm:text-4xl">{vehicle.name}</h2>
        <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-white/65">{vehicle.details}</p>
        <a href={whatsappLink(vehicle.fullName)} target="_blank" rel="noreferrer" className="action-button font-coolvetica mt-6 inline-flex items-center gap-2 rounded-full bg-[#e4161c] px-5 py-3 text-sm transition hover:bg-white hover:text-black">
          <WhatsappIcon className="h-5 w-5" /> MÁS INFORMACIÓN
        </a>
      </div>
    </article>
  );
}
