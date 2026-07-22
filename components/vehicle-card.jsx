"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { WhatsappIcon, whatsappLink } from "./site";

function Arrow({ direction = "right" }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={"h-5 w-5 " + (direction === "left" ? "rotate-180" : "")} aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>;
}

function Gallery({ vehicle }) {
  const [active, setActive] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);
  const pointerFrameRef = useRef(null);
  const total = vehicle.images.length;
  const visibleImages = vehicle.images.slice(0, 4);
  const show = (index) => { setActive((index + total) % total); setIsOpen(true); };
  const previous = () => setActive((current) => (current - 1 + total) % total);
  const next = () => setActive((current) => (current + 1) % total);

  useEffect(() => {
    if (!isOpen) return undefined;
    previousFocusRef.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "ArrowLeft") { event.preventDefault(); setActive((current) => (current - 1 + total) % total); }
      if (event.key === "ArrowRight") { event.preventDefault(); setActive((current) => (current + 1) % total); }
      if (event.key === "Escape") { event.preventDefault(); setIsOpen(false); }
      if (event.key === "Tab") {
        const focusable = [...(dialogRef.current?.querySelectorAll("button") || [])];
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, total]);

  useEffect(() => () => {
    if (pointerFrameRef.current) cancelAnimationFrame(pointerFrameRef.current);
  }, []);

  const moveImage = (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (pointerFrameRef.current) return;
    const target = event.currentTarget;
    pointerFrameRef.current = requestAnimationFrame(() => {
      const bounds = target.getBoundingClientRect();
      setPointer({
        x: (event.clientX - bounds.left) / bounds.width - 0.5,
        y: (event.clientY - bounds.top) / bounds.height - 0.5,
      });
      pointerFrameRef.current = null;
    });
  };

  return (
    <>
      <div className="bg-[#0a0a0a]">
        <div className="relative h-72 overflow-hidden sm:h-80" onMouseMove={moveImage} onMouseLeave={() => setPointer({ x: 0, y: 0 })}>
          <button type="button" onClick={() => setIsOpen(true)} className="relative block h-full w-full cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#e4161c]" aria-label={"Ampliar fotos de " + vehicle.name}>
            <Image
              src={vehicle.images[active]}
              alt={vehicle.name + " - foto " + (active + 1)}
              fill
              priority={active === 0}
              quality={78}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-500"
              style={{ transform: "scale(1.035) translate(" + pointer.x * 10 + "px, " + pointer.y * 10 + "px)" }}
            />
          </button>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/10" />
          <span className="absolute bottom-4 left-4 rounded-full bg-[#e4161c] px-3 py-1 text-xs font-extrabold tracking-widest">{vehicle.year}</span>
          <span className="absolute right-4 top-4 rounded-full bg-black/65 px-3 py-1 text-xs font-bold">{active + 1} / {total}</span>
          {total > 1 && (
            <>
              <button type="button" onClick={previous} className="absolute left-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition hover:bg-[#e4161c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label="Foto anterior"><Arrow direction="left" /></button>
              <button type="button" onClick={next} className="absolute right-3 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full bg-black/70 text-white transition hover:bg-[#e4161c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" aria-label="Foto siguiente"><Arrow /></button>
            </>
          )}
        </div>
        <div className="grid gap-1 border-t border-white/10" style={{ gridTemplateColumns: "repeat(" + Math.min(visibleImages.length, 4) + ", minmax(0, 1fr))" }}>
          {visibleImages.map((image, index) => (
            <button type="button" key={image} onClick={() => show(index)} className={"relative h-20 overflow-hidden focus-visible:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e4161c] " + (active === index ? "ring-2 ring-inset ring-[#e4161c]" : "opacity-65 hover:opacity-100")} aria-label={"Ver foto " + (index + 1)}>
              <Image src={image} alt="" fill sizes="(max-width: 640px) 25vw, 12vw" quality={58} className="object-cover" />
              {index === visibleImages.length - 1 && total > visibleImages.length && <span className="absolute inset-0 grid place-items-center bg-black/55 text-xs font-bold text-white">+{total - visibleImages.length} fotos</span>}
            </button>
          ))}
        </div>
      </div>
      {isOpen && (
        <div ref={dialogRef} className="fixed inset-0 z-50 grid place-items-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label={"Galería de " + vehicle.name} onClick={() => setIsOpen(false)}>
          <button ref={closeButtonRef} type="button" className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-2xl transition hover:bg-[#e4161c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white" onClick={() => setIsOpen(false)} aria-label="Cerrar galería">×</button>
          <button type="button" onClick={(event) => { event.stopPropagation(); previous(); }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-[#e4161c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:left-8" aria-label="Foto anterior"><Arrow direction="left" /></button>
          <div className="relative h-[88vh] w-[82vw]" onClick={(event) => event.stopPropagation()}>
            <Image src={vehicle.images[active]} alt={vehicle.name + " ampliada, foto " + (active + 1)} fill sizes="82vw" quality={88} className="object-contain" />
          </div>
          <button type="button" onClick={(event) => { event.stopPropagation(); next(); }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-[#e4161c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-white sm:right-8" aria-label="Foto siguiente"><Arrow /></button>
          <p className="absolute bottom-5 text-sm text-white/70">{active + 1} de {total} · Usá las flechas del teclado</p>
        </div>
      )}
    </>
  );
}

export default function VehicleCard({ vehicle }) {
  return (
    <article className="vehicle-card overflow-hidden rounded-2xl border border-white/10 bg-white/[.045] shadow-2xl shadow-black/40">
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
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-xs font-bold tracking-[.2em] text-[#e4161c]">{vehicle.category}</p>
          <span className={"rounded-full border px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider " + (vehicle.status === "Vendido" ? "border-[#e4161c]/60 bg-[#e4161c]/15 text-[#ff5b60]" : "border-emerald-400/40 bg-emerald-400/10 text-emerald-300")}>{vehicle.status || "Disponible"}</span>
        </div>
        <h2 className="font-title mt-2 text-3xl leading-none sm:text-4xl">{vehicle.name}</h2>
        <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-white/70">{vehicle.details}</p>
        <a href={whatsappLink(vehicle.fullName)} target="_blank" rel="noopener noreferrer" className="action-button font-coolvetica mt-6 inline-flex items-center gap-2 rounded-full bg-[#e4161c] px-5 py-3 text-sm transition hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
          <WhatsappIcon className="h-5 w-5" /> MÁS INFORMACIÓN
        </a>
      </div>
    </article>
  );
}
