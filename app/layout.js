import "./globals.css";
import Header from "../components/Header";
import { Footer } from "../components/Site";

export const metadata = {
  title: "Creative Design Studios (CDS) | Architecture, Exterior Design & Interior Design",
  description:
    "Multidisciplinary architecture, contemporary exterior facade engineering, and bespoke turnkey interior design studio in Guwahati.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
