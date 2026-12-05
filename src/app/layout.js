import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TechBridge Advisory Partners Pvt. Ltd. | Technology Venture Studio & Digital Solutions",
  description: "TechBridge Advisory Partners Pvt. Ltd. — A Technology Venture Studio and Digital Solutions Company. Building, incubating, and scaling digital ventures across Healthcare, Data Intelligence, and Creative Media.",
  icons: {
    icon: '/icon.jpeg?v=2',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
