const siteUrl = "https://alonsoautomotores.com.py";

export default function sitemap() {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${siteUrl}/autos`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/camiones`, changeFrequency: "weekly", priority: 0.9 },
  ];
}
