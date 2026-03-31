import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import LocalBusinessSchema from "../components/LocalBusinessSchema";

const barlow = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Maple Trades Co.",
  description: "Newmarket's Most Reliable Plumber",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <LocalBusinessSchema />
        {/* GA4 ANALYTICS — replace this comment with the GA4 script tag
            using process.env.NEXT_PUBLIC_GA4_ID when ready to track. */}
      </head>
      <body
        className={`${barlow.variable} ${inter.variable} font-body antialiased bg-bg text-text`}
      >
        <Nav />
        {children}
        <Footer />

        {/* GHL CHAT WIDGET — replace this comment with the script tag
           from GoHighLevel > Sites > Chat Widget when client is set up.
           Paste it here and the chat bubble will appear on every page. */}
      </body>
    </html>
  );
}
