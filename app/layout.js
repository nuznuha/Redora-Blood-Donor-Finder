import "./globals.css";
import Navbar from "./components/Navbar";

export const metadata = {
  title: "Redora",
  description: "Blood Donation Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          background: "#0b0b2b",
          fontFamily: "Arial",
        }}
      >
        <Navbar />

        {children}
      </body>
    </html>
  );
}