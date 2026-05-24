"use client";

import Link from "next/link";
import { useContext } from "react";
import { UIContext } from "../context/UIContext";

export default function LoginPage() {
  const { dark, fontSize, lang } =
  useContext(UIContext);
  return (
    <div
      style={{
        
        background: dark ? "#0b0f1a" : "#f4f4f4",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "60px",
      }}
    >
      {/* GLOW CIRCLES */}
      <div
        style={{
          width: 280,
          height: 280,
          borderRadius: "50%",
          background:
            "linear-gradient(180deg, #ff1a5f 0%, rgba(11,11,43,0) 100%)",
          position: "absolute",
          top: 80,
          left: 450,
          filter: "blur(10px)",
        }}
      />

      <div
        style={{
          width: 250,
          height: 250,
          borderRadius: "50%",
          background:
            "linear-gradient(180deg, #ff1a5f 0%, rgba(11,11,43,0) 100%)",
          position: "absolute",
          bottom: 40,
          right: 20,
          filter: "blur(15px)",
        }}
      />

      {/* LEFT TEXT */}
      <div style={{ zIndex: 2 }}>
        <h1
          style={{
            color: dark ? "white" : "#111",
            fontSize: fontSize + 8,
            fontWeight: "700",
            marginBottom: "40px",
          }}
        >
          Welcome Back !
        </h1>

        <div
  style={{
    border: "3px solid white",
    width: "420px",
    padding: "12px 0",
    textAlign: "center",
    marginTop: "10px",
  }}
    >
          <p
            style={{
              color: dark ? "white" : "#111",
              fontSize: fontSize + 4,
              fontStyle: "italic",
              margin: 0,
              fontWeight: "600",
            }}
          >
            Find Donors Easily !
          </p>
        </div>
      </div>

      {/* LOGIN CARD */}
      <div
        style={{
          width: "520px",
          padding: "50px",
          borderRadius: "24px",
          border: "1px solid rgba(255,255,255,0.25)",
          backdropFilter: "blur(30px)",
          background: "rgba(20,20,50,0.25)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
          zIndex: 2,
        }}
      >
        <h2
          style={{
            color: "#ff2d55",
            fontSize: fontSize + 4,
            textAlign: "center",
            marginBottom: "5px",
          }}
        >
          Login
        </h2>

        <p
          style={{
            color: dark ? "white" : "#111",
            textAlign: "center",
            fontStyle: "italic",
            marginBottom: "40px",
            fontSize: fontSize + 4,
          }}
        >
          Glad You're Back!
        </p>

        <input
          type="text"
          placeholder="Username"
          style={inputStyle}
        />

        <input
          type="password"
          placeholder="Password"
          style={inputStyle}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "30px",
            color: "white",
            fontWeight: "600",
          }}
        >
          <input type="checkbox" />
          Remember me
        </div>

        <button style={buttonStyle}>
          Login
        </button>

        <p
  style={{
    color: dark ? "white" : "#111",
    textAlign: "center",
    marginTop: "25px",
  }}
>
  Don’t have an Account yet?{" "}

  <Link
    href="/register"
    style={{
      color: "#ff2d55",
      textDecoration: "none",
      fontWeight: "700",
    }}
  >
    Register
  </Link>
</p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  height: "52px",
  marginBottom: "24px",
  borderRadius: "12px",
  border: "none",
  paddingLeft: "16px",
  background: "#34344A",
  color: dark ? "white" : "#111",
  fontSize: fontSize + 4,
};

const buttonStyle = {
  width: "100%",
  height: "52px",
  border: "none",
  borderRadius: "10px",
  background: "linear-gradient(90deg,#8E2239,#ff1a5f)",
  color: dark ? "white" : "#111",
  fontSize: fontSize + 4,
  fontWeight: "700",
  cursor: "pointer",
};
