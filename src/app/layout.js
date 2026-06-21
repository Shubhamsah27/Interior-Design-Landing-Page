import { Cormorant_Garamond, Jost, Josefin_Sans } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

const josefinSans = Josefin_Sans({
  variable: "--font-josefin",
  subsets: ["latin"],
  weight: ["300", "400"],
  display: "swap",
});

export const metadata = {
  title: "Aurum Spaces | Luxury Interior Design Studio Mumbai",
  description: "Aurum Spaces is a premium, high-end luxury interior design studio based in Mumbai. We craft bespoke, photorealistic 3D residential and commercial spaces.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorantGaramond.variable} ${jost.variable} ${josefinSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#05050A] text-[#D0CCC6]">
        {children}
      </body>
    </html>
  );
}

