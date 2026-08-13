import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RootGest Cloud | El Sistema Operativo Inmobiliario SaaS",
  description: "La infraestructura digital para agencias e inmobiliarias. CRM, inventario sincronizado, visitas y analítica de negocios en una sola plataforma.",
  keywords: ["SaaS Inmobiliario", "CRM Bienes Raíces", "Real Estate Operating System", "RootGest Cloud", "Sindicación de Portales"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
