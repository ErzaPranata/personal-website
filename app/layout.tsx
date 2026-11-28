import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://erzapranata.vercel.app"),
  title: "Erza Pranata | Software Engineer & Tech Enthusiast",
  description: "Portofolio profesional Erza Pranata Ramadhan. Lulusan Teknik Informatika (IPK 3.76) dengan keahlian di Web Development, Backend API, Machine Learning, dan Cyber Security.",
  keywords: ["Erza Pranata", "Software Engineer", "Backend Developer", "Web Developer", "Cyber Security", "Data Mining", "Portofolio IT"],
  authors: [{ name: "Erza Pranata Ramadhan" }],
  openGraph: {
    title: "Erza Pranata | Technical Showcase",
    description: "Lihat karya, pengalaman, dan keahlian Erza Pranata di bidang Software Engineering.",
    url: "https://erzapranata.vercel.app",
    siteName: "Erza Pranata Portfolio",
    images: [
      {
        url: "/assets/PP.jpg",
        width: 800,
        height: 800,
        alt: "Foto Profil Erza Pranata",
      }
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Erza Pranata | Software Engineer",
    description: "Portofolio profesional Erza Pranata Ramadhan. Lulusan Teknik Informatika (IPK 3.76).",
    images: ["/assets/PP.jpg"],
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased bg-[#030303]">
        {children}
      </body>
    </html>
  );
}