import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://cristianovieira1.github.io/"),
  alternates: { canonical: "https://cristianovieira1.github.io/portfolio-vania-raskopf/" },
  title: "Vânia Raskopf | Enfermeira | Portfólio Profissional",
  description: "Conheça Vânia Raskopf, enfermeira graduada com 13 anos de experiência assistencial como técnica de enfermagem, formação em gestão hospitalar e disponibilidade para oportunidades na Serra Gaúcha.",
  applicationName: "Vânia Raskopf · Enfermagem",
  keywords: ["Vânia Raskopf", "Enfermeira", "Enfermeira hospitalar", "Gestão hospitalar", "Assistência de enfermagem", "Segurança do paciente", "Enfermagem humanizada", "Enfermagem no Rio Grande do Sul", "Canela", "Gramado"],
  openGraph: {
    title: "Vânia Raskopf | Enfermeira",
    description: "Enfermagem com experiência, conhecimento e presença humana. Disponível para oportunidades em Canela, Gramado e Serra Gaúcha.",
    locale: "pt_BR",
    type: "profile",
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/vania-raskopf.webp`, width: 898, height: 1600, alt: "Vânia Raskopf, enfermeira" }],
  },
  twitter: { card: "summary_large_image", title: "Vânia Raskopf | Enfermeira", description: "Portfólio profissional de Vânia Raskopf.", images: [`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/vania-raskopf.webp`] },
  icons: { icon: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/favicon.svg` },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: "Vânia Raskopf", jobTitle: "Enfermeira", description: "Enfermeira graduada com 13 anos de experiência profissional como técnica de enfermagem.", email: "mailto:vaniaraskopf.vr@gmail.com", telephone: "+55 51 99887-7333", address: { "@type": "PostalAddress", addressLocality: "Canela", addressRegion: "RS", addressCountry: "BR" }, alumniOf: { "@type": "CollegeOrUniversity", name: "Universidade La Salle" }, sameAs: ["https://www.linkedin.com/in/v%C3%A2nia-raskopf-9698b81b7/"] }).replace(/</g, "\\u003c") }} /></body>
    </html>
  );
}
