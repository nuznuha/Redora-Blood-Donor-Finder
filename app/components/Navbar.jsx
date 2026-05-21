"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {

  const pathname = usePathname();

  const navStyle = {
    color: "white",
    textDecoration: "none",
    transition: "0.3s",
    fontWeight: "600",
  };

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "22px 50px",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        backdropFilter: "blur(18px)",
        background: "rgba(10,10,30,0.55)",
        borderBottom: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 4px 25px rgba(0,0,0,0.35)",
      }}
    >
      {/* LOGO */}
      <h2
        style={{
          fontWeight: 900,
          color: "#ff2d55",
          fontSize: 20,
          margin: 0,
        }}
      >
        REDORA
      </h2>

      {/* LINKS */}
      <div
        style={{
          display: "flex",
          gap: "35px",
          alignItems: "center",
          fontSize: "18px",
        }}
      >
        <Link
          href="/"
          style={{
            ...navStyle,
            color: pathname === "/" ? "#ff2d55" : "white",
          }}
        >
          Home
        </Link>

        <Link
          href="/donor"
          style={navStyle}
        >
          Donor
        </Link>

        <Link
          href="/about"
          style={navStyle}
        >
          About
        </Link>

        <Link
          href="/login"
          style={{
            ...navStyle,
            color:
              pathname === "/login" ||
              pathname === "/register"
                ? "#ff2d55"
                : "white",
          }}
        >
          Login
        </Link>
      </div>
    </nav>
  );
}