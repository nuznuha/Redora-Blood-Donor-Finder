import Link from "next/link";
export default function RegisterPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0b0f1a",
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
          bottom: 80,
          left: 20,
          filter: "blur(15px)",
        }}
      />

      {/* LEFT CARD */}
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
            fontSize: "34px",
            textAlign: "center",
          }}
        >
          Register
        </h2>

        <p
          style={{
            color: "white",
            textAlign: "center",
            fontStyle: "italic",
            marginBottom: "40px",
            fontSize: "24px",
          }}
        >
          Just some details to get you in!
        </p>

        <input placeholder="Username" style={inputStyle} />
        <input placeholder="Email/Phone Number" style={inputStyle} />
        <input placeholder="Password" style={inputStyle} />
        <input placeholder="Confirm Password" style={inputStyle} />

        <button style={buttonStyle}>
          Register
        </button>

        <p
  style={{
    color: "white",
    textAlign: "center",
    marginTop: "25px",
  }}
>
  Already have an Account?{" "}

  <Link
    href="/login"
    style={{
      color: "#ff2d55",
      textDecoration: "none",
      fontWeight: "700",
    }}
  >
    Login
  </Link>
</p>
      </div>

      {/* RIGHT TEXT */}
      <div style={{ zIndex: 2 }}>
        <h1
          style={{
            color: "white",
            fontSize: "72px",
            fontWeight: "700",
            marginBottom: "40px",
          }}
        >
          Join us today!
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
              color: "white",
              fontSize: "20px",
              fontStyle: "italic",
              margin: 0,
              fontWeight: "600",
            }}
          >
            Ready to get started?
          </p>
        </div>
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
  paddingLeft: "20px",
  background: "#34344A",
  color: "white",
  fontSize: "20px",
};

const buttonStyle = {
  width: "100%",
  height: "60px",
  border: "none",
  borderRadius: "12px",
  background: "linear-gradient(90deg,#8E2239,#ff1a5f)",
  color: "white",
  fontSize: "22px",
  fontWeight: "700",
  cursor: "pointer",
};