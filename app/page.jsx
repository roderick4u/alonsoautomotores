import Link from "next/link";
import { ContactIcon, Footer, Header, WhatsappIcon, WHATSAPP } from "../components/site";

const social = [
  ["Instagram", "https://www.instagram.com/automotoresalonso/", "instagram"],
  ["TikTok", "https://www.tiktok.com/@alonso.automotores", "tiktok"],
  ["Facebook", "https://www.facebook.com/alonso.automotores", "facebook"],
];

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="relative isolate min-h-[calc(100svh-62px)] overflow-hidden bg-[#030303]">
          <img src="/hero-alonso.jpg" alt="Chevrolet Trailblazer roja en carretera" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#030303]/95 via-[#030303]/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-36 bg-gradient-to-t from-[#030303] to-transparent" />
          <div className="mx-auto flex min-h-[calc(100svh-62px)] max-w-7xl flex-col justify-center px-5 py-16 sm:px-8">
            <div className="max-w-xl">
              <h1 className="font-title text-6xl leading-[.89] text-white drop-shadow-2xl sm:text-8xl">
                UN VEHICULO
                <br />
                <span className="text-[#e4161c]">PARA CADA</span>
                <br />
                CAMINO.
              </h1>
              <p className="mt-7 max-w-md text-base leading-relaxed text-white/80 sm:text-lg">
                Encontrá unidades seleccionadas, atención cercana y la confianza para avanzar.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/autos" className="action-button font-coolvetica rounded-full bg-[#e4161c] px-7 py-3 text-sm text-white shadow-xl shadow-black/30 hover:bg-white hover:text-black">
                  VEHICULOS
                </Link>
                <Link href="/camiones" className="action-button font-coolvetica rounded-full border border-white/50 bg-black/25 px-7 py-3 text-sm text-white backdrop-blur-sm hover:bg-white hover:text-black">
                  CAMIONES
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute bottom-8 right-5 hidden items-center gap-3 text-right text-xs font-bold uppercase tracking-[.22em] text-white/65 lg:flex">
            <span className="h-px w-12 bg-[#e4161c]" />
            Calidad que se mueve
          </div>
        </section>

        <section className="bg-[#030303] px-5 py-20 sm:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 className="font-title text-5xl sm:text-6xl">ENCONTRÁ TU MÁQUINA</h2>
              <p className="max-w-sm text-sm leading-relaxed text-white/60">Opciones para la ciudad, el trabajo y los desafíos que siguen.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <Link href="/autos" className="action-button group relative min-h-64 overflow-hidden rounded-2xl border border-[#e4161c]/60 bg-[#e4161c] p-8 hover:bg-[#ba0e14]">
                <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full border-[28px] border-white/10 transition group-hover:scale-110" />
                <h3 className="font-title relative mt-16 text-6xl">VEHICULOS</h3>
                <p className="relative mt-2 text-white/85">SUVs y vehículos para cada día.</p>
                <span className="relative mt-8 inline-block font-bold text-white">EXPLORAR →</span>
              </Link>
              <Link href="/camiones" className="action-button group relative min-h-64 overflow-hidden rounded-2xl border border-white/15 bg-[#111] p-8 hover:border-[#e4161c]">
                <div className="absolute -bottom-24 -right-5 h-64 w-64 rounded-full border-[34px] border-[#e4161c]/15 transition group-hover:scale-110" />
                <h3 className="font-title relative mt-16 text-6xl">CAMIONES</h3>
                <p className="relative mt-2 text-white/70">Potencia lista para trabajar.</p>
                <span className="relative mt-8 inline-block font-bold text-[#e4161c]">EXPLORAR →</span>
              </Link>
            </div>
          </div>
        </section>

        <section id="contacto" className="border-y border-white/10 bg-[#101010] px-5 py-20 sm:px-8">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div>
              <p className="font-coolvetica text-xs text-[#e4161c]">ESTAMOS PARA AYUDARTE</p>
              <h2 className="font-title mt-2 text-6xl">LLAMANOS.</h2>
              <p className="mt-5 max-w-md text-lg text-white/75">Consultá disponibilidad, precio o coordiná una visita. Estamos para ayudarte.</p>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="action-button font-coolvetica mt-8 inline-flex items-center gap-3 rounded-full bg-[#e4161c] px-6 py-4 text-sm hover:bg-white hover:text-black">
                <WhatsappIcon className="h-6 w-6" /> WHATSAPP
              </a>
              <img src="/logo-alonso.png" alt="Alonso Automotores" className="mt-16 w-72 max-w-full" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a href="tel:+595985748555" className="group rounded-xl bg-[#030303] p-5 transition hover:-translate-y-1 hover:bg-[#171717]">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e4161c] text-white"><ContactIcon type="phone" /></span>
                  <p className="font-coolvetica text-xs text-[#e4161c]">TELÉFONO</p>
                </div>
                <p className="mt-3 font-bold">+595 985 748555</p>
              </a>
              <a href="mailto:alonsoautos@hotmail.com" className="group rounded-xl bg-[#030303] p-5 transition hover:-translate-y-1 hover:bg-[#171717]">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e4161c] text-white"><ContactIcon type="email" /></span>
                  <p className="font-coolvetica text-xs text-[#e4161c]">EMAIL</p>
                </div>
                <p className="mt-3 break-all font-bold">alonsoautos@hotmail.com</p>
              </a>
              <a href="https://maps.app.goo.gl/JN8USP1uSoHW74wB6" target="_blank" rel="noreferrer" className="group rounded-xl bg-[#030303] p-5 transition hover:-translate-y-1 hover:bg-[#171717] sm:col-span-2">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#e4161c] text-white"><ContactIcon type="location" /></span>
                  <p className="font-coolvetica text-xs text-[#e4161c]">DIRECCIÓN</p>
                </div>
                <p className="mt-3 font-bold">Coronel Bogado, Paraguay</p>
                <p className="mt-1 text-sm text-white/55">Ruta 1 Km 324, Antequera</p>
              </a>
              <div className="overflow-hidden rounded-xl border border-white/10 bg-[#030303] sm:col-span-2">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <p className="font-coolvetica text-xs text-[#e4161c]">ENCONTRANOS EN EL MAPA</p>
                  <a href="https://maps.app.goo.gl/JN8USP1uSoHW74wB6" target="_blank" rel="noreferrer" className="text-xs font-bold text-white/60 hover:text-white">ABRIR MAPS ↗</a>
                </div>
                <iframe title="Ubicación Alonso Automotores" src="https://www.google.com/maps?q=Coronel+Bogado,+Paraguay&output=embed" className="h-64 w-full border-0 grayscale-[.2] sm:h-72" loading="lazy" />
              </div>
              <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2 text-sm font-bold sm:col-span-2">
                {social.map(([name, url, icon]) => (
                  <a key={name} href={url} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-[#e4161c]">
                    <ContactIcon type={icon} className="h-5 w-5" />{name}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
