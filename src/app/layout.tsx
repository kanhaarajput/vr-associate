import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BubbleCursor from "@/components/BubbleCursor";
import VRPreloader from "@/components/VRPreloader";

export const metadata: Metadata = {
  title: "VR ASSOCIATES | Labour Law & Compliance Consultancy",
  description:
    "Complete Business Compliance & Registration Services Under One Roof. End-to-end support for EPFO, ESIC, GST, Labour Laws, PSARA, and all business registrations.",
  keywords: [
    "VR Associates",
    "Labour Law Consultant",
    "EPFO Registration",
    "ESIC Challan",
    "GST Services",
    "PSARA Licence",
    "Shop and Establishment",
    "Business Compliance India"
  ],
  icons: {
    icon: "/assets/logo.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="stylesheet" href="/custom-styles.css" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F5F7FA] text-slate-800 antialiased font-sans selection:bg-amber-400 selection:text-slate-950">
        <VRPreloader />
        <BubbleCursor />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
