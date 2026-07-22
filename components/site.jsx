import Image from "next/image";
import Link from "next/link";

export const WHATSAPP = "https://wa.link/snu3uu";
export const MAPS_URL = "https://www.google.com/maps/place/Alonso+Automotores+Antequera/@-27.1835001,-56.2193683,17z/data=!3m1!4b1!4m6!3m5!1s0x94577f807efa75e1:0x839a1bcb36b9facb!8m2!3d-27.1835049!4d-56.2167934!16s%2Fg%2F11fqbpyfkp?entry=tts&g_ep=EgoyMDI2MDcxNS4wIPu8ASoASAFQAw%3D%3D&skid=d56b88f9-aff4-421d-9df7-b4a204566849";
export const MAPS_EMBED_URL = "https://www.google.com/maps?q=-27.1835049,-56.2167934&z=17&output=embed";

export function whatsappLink(model) {
  return `${WHATSAPP}?text=${encodeURIComponent(`Hola! Me interesa ${model}.`)}`;
}

export function WhatsappIcon({ className = "" }) {
  return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.05 4.94A9.9 9.9 0 0 0 12.04 2C6.57 2 2.13 6.43 2.13 11.9c0 1.75.46 3.46 1.34 4.96L2 22l5.28-1.38a9.9 9.9 0 0 0 4.75 1.21h.01c5.46 0 9.9-4.44 9.9-9.91a9.84 9.84 0 0 0-2.89-6.98Zm-7.01 15.2a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.13.82.84-3.04-.2-.31a8.18 8.18 0 0 1-1.25-4.36c0-4.52 3.68-8.2 8.21-8.2a8.2 8.2 0 0 1 5.8 2.4 8.15 8.15 0 0 1 2.4 5.8c0 4.52-3.68 8.2-8.19 8.22Zm4.5-6.15c-.25-.13-1.48-.73-1.71-.81-.23-.09-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.29.19-.54.06a6.7 6.7 0 0 1-2.01-1.24 7.5 7.5 0 0 1-1.39-1.73c-.15-.26-.02-.4.11-.53l.38-.43c.12-.13.15-.25.23-.42.08-.17.04-.32-.02-.45-.06-.12-.57-1.37-.78-1.88-.21-.49-.42-.42-.57-.43h-.49a.95.95 0 0 0-.69.32c-.23.26-.9.87-.9 2.13s.92 2.47 1.05 2.64c.12.17 1.81 2.76 4.38 3.87.61.26 1.09.42 1.46.54.61.19 1.17.16 1.61.1.49-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.3Z" /></svg>;
}

export function ContactIcon({ type, className = "h-5 w-5" }) {
  if (type === "phone") return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M21 16.5v2.25A1.75 1.75 0 0 1 19.08 20.5 17.36 17.36 0 0 1 3.5 4.92 1.75 1.75 0 0 1 5.25 3H7.5a1.75 1.75 0 0 1 1.73 1.47c.11.81.31 1.59.6 2.33a1.75 1.75 0 0 1-.39 1.84L8.5 9.59a14 14 0 0 0 5.91 5.91l.95-.94a1.75 1.75 0 0 1 1.84-.4c.74.3 1.52.5 2.33.6A1.75 1.75 0 0 1 21 16.5Z" /></svg>;
  if (type === "email") return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
  if (type === "location") return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
  if (type === "instagram") return <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none" /></svg>;
  if (type === "tiktok") return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.6 3h2.7c.2 1.9 1.3 3.2 3.2 3.4v2.7a7.8 7.8 0 0 1-3.2-.8v5.8a6 6 0 1 1-6-6c.3 0 .6 0 .9.1v2.9a3.3 3.3 0 1 0 2 3v-11Z" /></svg>;
  if (type === "facebook") return <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V10H8v3h2.4v8h3.1Z" /></svg>;
  return null;
}

const navLinks = [
  ["INICIO", "/"],
  ["VEHICULOS", "/autos"],
  ["CAMIONES", "/camiones"],
  ["CONTACTANOS", "/#contacto"],
];

export function Header() {
  return <header className="sticky top-0 z-30 border-b border-white/10 bg-[#030303]/95 backdrop-blur">
    <a href="#contenido" className="skip-link">Saltar al contenido</a>
    <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 sm:px-8">
      <Link href="/" aria-label="Inicio Alonso Automotores" className="flex items-center"><Image src="/logo-alonso.png" alt="Alonso Automotores" width={3165} height={923} sizes="(max-width: 640px) 128px, 160px" className="header-logo h-8 w-32 object-contain object-left sm:h-9 sm:w-40" /></Link>
      <nav aria-label="Navegación principal" className="font-coolvetica hidden items-center gap-4 text-xs text-white lg:flex sm:gap-7 sm:text-sm">
        {navLinks.map(([label, href]) => <Link key={href} className="nav-link" href={href}>{label}</Link>)}
      </nav>
      <details className="group relative lg:hidden">
        <summary className="flex min-h-10 cursor-pointer list-none items-center rounded-full border border-white/20 px-4 font-coolvetica text-xs text-white transition hover:border-[#e4161c] hover:text-[#e4161c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#e4161c]">MENÚ</summary>
        <nav aria-label="Navegación móvil" className="absolute right-0 top-12 min-w-48 rounded-xl border border-white/15 bg-[#0b0b0b] p-2 shadow-2xl shadow-black/50">
          {navLinks.map(([label, href]) => <Link key={href} className="block rounded-lg px-4 py-3 font-coolvetica text-sm text-white transition hover:bg-[#e4161c]" href={href}>{label}</Link>)}
        </nav>
      </details>
    </div>
  </header>;
}

export function FloatingWhatsapp() {
  return <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Escribir por WhatsApp" className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#e4161c] px-4 py-3 text-sm font-bold text-white shadow-xl shadow-black/50 transition hover:-translate-y-1 hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"><WhatsappIcon className="h-5 w-5" /><span className="hidden sm:inline">WHATSAPP</span></a>;
}

export function Footer() {
  return <footer className="border-t border-white/10 bg-[#030303] px-5 py-8 text-center text-sm text-white/60"><p>© {new Date().getFullYear()} Alonso Automotores. Todos los derechos reservados.</p></footer>;
}
