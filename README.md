# Alonso Automotores

Sitio web de Alonso Automotores, una playa de venta de vehículos y camiones en Paraguay. Está construido con Next.js, React y Tailwind CSS.

## Requisitos

- Node.js 20.9 o superior
- npm 10 o superior

## Desarrollo local

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | Uso |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de producción |
| `npm run start` | Servir la compilación de producción |
| `npm run lint` | Revisar el código con ESLint |

## Estructura

```text
app/                  Rutas y páginas de Next.js
components/           Header, footer, galerías y tarjetas de vehículos
public/               Logos, tipografía, hero y fotos de unidades
```

Las páginas principales son `/`, `/autos` y `/camiones`. Las galerías de Trailblazer, Kia Sportage y Scania 124 470 permiten ampliar fotos, usar flechas laterales y navegar con el teclado.

## Contacto y contenido

Los enlaces de WhatsApp, redes, teléfono, email, ubicación y el mapa están definidos en `app/page.jsx` y `components/site.jsx`. Para agregar o actualizar unidades, editá los arreglos de datos en `app/autos/page.jsx` o `app/camiones/page.jsx` y colocá las fotos en `public/`.

El botón “Importá tu vehículo” funciona como contacto comercial y redirige a WhatsApp; no requiere backend ni variables de entorno.

## Producción

```bash
npm ci
npm run build
npm run start
```

El proyecto puede desplegarse directamente en Vercel o en cualquier servidor Node.js compatible con Next.js. El workflow de GitHub Actions ejecuta la compilación en cada push y pull request.

## Licencia

El contenido, las fotografías y los logotipos pertenecen a Alonso Automotores. No reutilizar estos materiales sin autorización.
