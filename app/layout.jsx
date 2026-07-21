import "./globals.css";

export const metadata = {
  title: "Alonso Automotores | Autos y Camiones",
  description: "Venta de vehículos y camiones en Antequera, Paraguay.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
