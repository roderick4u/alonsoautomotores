export default function manifest() {
  return {
    name: "Alonso Automotores",
    short_name: "Alonso",
    description: "Vehículos y camiones en Paraguay.",
    start_url: "/",
    display: "standalone",
    background_color: "#030303",
    theme_color: "#030303",
    icons: [{ src: "/logo-alonso-mini.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
