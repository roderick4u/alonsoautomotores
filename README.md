# Alonso Automotores

Sitio web de Alonso Automotores, una playa de venta de vehículos y camiones en Paraguay. Está construido con Next.js, React y Tailwind CSS.

<p><a href="alonsoautomotores.com.py">🔗 LINK OFICIAL</a></p>
## Requisitos

- Node.js 20.9 o superior
- npm 10 o superior

## Desarrollo local

```bash
npm ci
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
app/                  Rutas, metadata, sitemap, robots y manifest de Next.js
components/           Header, footer, filtros, galerías y tarjetas de vehículos
public/               Logos, tipografía y fotos WebP optimizadas
original-assets/      Fotos originales locales (ignorado por Git)
```

Las páginas principales son `/`, `/autos` y `/camiones`. Las galerías permiten ampliar fotos, usar flechas laterales y navegar con el teclado. Las miniaturas muestran las primeras fotos y el resto se carga al avanzar en la galería.

## Contenido y contacto

Los vehículos y sus especificaciones están definidos en `app/autos/page.jsx` y `app/camiones/page.jsx`. Para agregar una unidad, añadila al arreglo correspondiente y colocá sus imágenes optimizadas en `public/`.

Los enlaces de WhatsApp, redes, teléfono, email y la ubicación están centralizados en `components/site.jsx`. El mapa usa las coordenadas exactas de Alonso Automotores en Coronel Bogado.

El contacto comercial de las páginas de inventario redirige a WhatsApp; no requiere backend, API keys ni variables de entorno.

## Imágenes

Las fotos publicadas están en WebP para reducir el tamaño de descarga. Las imágenes originales se conservan localmente en `original-assets/` y están excluidas del repositorio mediante `.gitignore`.

## Producción

```bash
npm ci
npm run build
npm run start
```

El proyecto puede desplegarse directamente en cualquier servidor Node.js compatible con Next.js. El workflow de GitHub Actions ejecuta lint y compilación en cada push y pull request.

## Licencia

El contenido, las fotografías y los logotipos pertenecen a Alonso Automotores. No reutilizar estos materiales sin autorización.
