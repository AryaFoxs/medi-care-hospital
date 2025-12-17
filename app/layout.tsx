import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://medicare.co.id"),
  title: {
    default: "MediCare Hospital - Layanan Kesehatan Terpercaya",
    template: "%s | MediCare Hospital",
  },
  description:
    "MediCare Hospital menyediakan layanan kesehatan berkualitas dengan dokter spesialis berpengalaman dan fasilitas modern. Unit Gawat Darurat 24 jam, rawat inap, dan berbagai layanan medis lengkap di Jakarta.",
  keywords: [
    "rumah sakit",
    "hospital",
    "kesehatan",
    "dokter",
    "spesialis",
    "kardiologi",
    "neurologi",
    "pediatri",
    "gawat darurat",
    "rawat inap",
    "klinik",
    "medical center",
    "Jakarta",
    "Indonesia",
  ],
  authors: [{ name: "MediCare Hospital", url: "https://medicare.co.id" }],
  creator: "MediCare Hospital",
  publisher: "MediCare Hospital",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://medicare.co.id",
    siteName: "MediCare Hospital",
    title: "MediCare Hospital - Layanan Kesehatan Terpercaya",
    description:
      "Layanan kesehatan berkualitas dengan dokter spesialis berpengalaman dan fasilitas modern. UGD 24 jam.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MediCare Hospital - Rumah Sakit Terpercaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MediCare Hospital - Layanan Kesehatan Terpercaya",
    description:
      "Layanan kesehatan berkualitas dengan dokter spesialis berpengalaman dan fasilitas modern.",
    images: ["/og-image.jpg"],
    creator: "@medicarehospital",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  alternates: {
    canonical: "https://medicare.co.id",
    languages: {
      "id-ID": "https://medicare.co.id",
      "en-US": "https://medicare.co.id/en",
    },
  },
};

// JSON-LD Structured Data for MedicalBusiness
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://medicare.co.id/#organization",
  name: "MediCare Hospital",
  description:
    "MediCare Hospital menyediakan layanan kesehatan berkualitas dengan dokter spesialis berpengalaman dan fasilitas modern.",
  url: "https://medicare.co.id",
  logo: {
    "@type": "ImageObject",
    url: "https://medicare.co.id/logo.png",
    width: 200,
    height: 200,
  },
  image: "https://medicare.co.id/og-image.jpg",
  telephone: "+62-21-1234-5678",
  email: "info@medicare.co.id",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jl. Kesehatan No. 123",
    addressLocality: "Jakarta Selatan",
    addressRegion: "DKI Jakarta",
    postalCode: "12345",
    addressCountry: "ID",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: -6.2088,
    longitude: 106.8456,
  },
  hasMap: "https://maps.google.com/?q=-6.2088,106.8456",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
      description: "Emergency services available 24/7",
    },
  ],
  priceRange: "$$",
  currenciesAccepted: "IDR",
  paymentAccepted: ["Cash", "Credit Card", "Debit Card", "Insurance"],
  medicalSpecialty: [
    { "@type": "MedicalSpecialty", name: "Cardiology" },
    { "@type": "MedicalSpecialty", name: "Neurology" },
    { "@type": "MedicalSpecialty", name: "Pediatrics" },
    { "@type": "MedicalSpecialty", name: "Orthopedics" },
    { "@type": "MedicalSpecialty", name: "Emergency Medicine" },
  ],
  isAcceptingNewPatients: true,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "1250",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [
    "https://facebook.com/medicarehospital",
    "https://instagram.com/medicarehospital",
    "https://twitter.com/medicareid",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${inter.className} antialiased bg-background text-foreground`}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

