"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

// LANGUAGE TRANSLATIONS with full names
const translations = {
  EN: {
    name: "English",
    settings: "Settings",
    findBloodDonors: "Find Blood Donors in Minutes",
    connectDonors: "Connect with nearby donors instantly during emergencies.",
    findDonorBtn: "Find a Donor",
    becomeDonorBtn: "Become a Donor",
    howItWorks: "How It Works",
    steps: ["Register", "Search", "Connect"],
    ourImpact: "Our Impact",
    donors: "Donors",
    donations: "Donations",
    cities: "Cities",
  },
  BN: {
    name: "বাংলা",
    settings: "সেটিংস",
    findBloodDonors: "মিনিটের মধ্যে রক্ত দাতাদের খুঁজুন",
    connectDonors: "জরুরি অবস্থায় নিকটবর্তী দাতাদের সঙ্গে সংযুক্ত হোন।",
    findDonorBtn: "দাতা খুঁজুন",
    becomeDonorBtn: "দাতা হোন",
    howItWorks: "কিভাবে কাজ করে",
    steps: ["নিবন্ধন", "অনুসন্ধান", "সংযোগ"],
    ourImpact: "আমাদের প্রভাব",
    donors: "দাতারা",
    donations: "ডোনেশন",
    cities: "শহর",
  },
  ES: {
    name: "Español",
    settings: "Ajustes",
    findBloodDonors: "Encuentra donantes de sangre en minutos",
    connectDonors: "Conéctate con donantes cercanos al instante durante emergencias.",
    findDonorBtn: "Buscar un donante",
    becomeDonorBtn: "Conviértete en donante",
    howItWorks: "Cómo funciona",
    steps: ["Registrarse", "Buscar", "Conectar"],
    ourImpact: "Nuestro impacto",
    donors: "Donantes",
    donations: "Donaciones",
    cities: "Ciudades",
  },
  FR: {
    name: "Français",
    settings: "Paramètres",
    findBloodDonors: "Trouvez des donneurs de sang en quelques minutes",
    connectDonors: "Connectez-vous instantanément avec les donneurs proches en cas d'urgence.",
    findDonorBtn: "Trouver un donneur",
    becomeDonorBtn: "Devenir donneur",
    howItWorks: "Comment ça marche",
    steps: ["S'inscrire", "Rechercher", "Se connecter"],
    ourImpact: "Notre impact",
    donors: "Donneurs",
    donations: "Dons",
    cities: "Villes",
  }
};

export default function Home() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [fontSize, setFontSize] = useState(16);
  const [lang, setLang] = useState("EN");
  const [langOpen, setLangOpen] = useState(false);

  const t = translations[lang];

  const bg = dark ? "#121212" : "#FFF7F5";
  const text = dark ? "#fff" : "#222";
  const cardBg = dark ? "rgba(50,50,50,0.6)" : "rgba(255,255,255,0.7)";

  const cardStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "16px",
    borderRadius: "14px",
    background: cardBg,
    backdropFilter: "blur(10px)",
    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
    fontFamily: "inherit"
  };

  const toggleStyle = (active) => ({
    width: "40px",
    height: "22px",
    borderRadius: "20px",
    background: active ? "#D32F2F" : "#ccc",
    position: "relative",
    cursor: "pointer"
  });

  const toggleCircle = (active) => ({
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#fff",
    position: "absolute",
    top: "2px",
    left: active ? "20px" : "2px",
    transition: "0.3s"
  });

  // Ref to measure longest language name
  const langRef = useRef(null);
  const [langWidth, setLangWidth] = useState(150);

  useEffect(() => {
    if (langRef.current) {
      const widths = Object.keys(translations).map(l => {
        const span = document.createElement("span");
        span.style.visibility = "hidden";
        span.style.position = "absolute";
        span.style.fontFamily = "inherit";
        span.style.fontWeight = "500";
        span.style.fontSize = "16px";
        span.innerText = translations[l].name;
        document.body.appendChild(span);
        const w = span.offsetWidth;
        document.body.removeChild(span);
        return w;
      });
      const maxWidth = Math.max(...widths);
      setLangWidth(maxWidth + 50); // padding + arrow
    }
  }, []);

  return (
    <main style={{
      background: bg,
      color: text,
      fontFamily: "inherit",
      fontSize: `${fontSize}px`,
      transition: "0.3s"
    }}>

      {/* NAVBAR */}
      <nav style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "18px 40px",
        background: "#D32F2F",
        color: "#fff",
        fontFamily: "inherit"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Image src="/logo.jpeg" width={50} height={50} alt="logo"/>
          <h2>Redora</h2>
        </div>

        <div style={{ display: "flex",alignItems: "center", gap: "25px" }}>
          <a href="#" style={{ color: "#fff" }}>Home</a>
          <a href="#" style={{ color: "#fff" }}>Find Donor</a>
          <a href="#" style={{ color: "#fff" }}>Become Donor</a>
          <a href="#" style={{ color: "#fff" }}>Login</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ position: "relative", height: "75vh", maxHeight: "600px" }}>
        <Image src="/hero-image-v.jpeg" alt="hero" fill quality={100} priority style={{ objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.45)" }}/>
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center", color: "#fff" }}>
          <h1 style={{ fontSize: "42px", marginBottom: "15px" }}>{t.findBloodDonors}</h1>
          <p style={{ marginBottom: "25px" }}>{t.connectDonors}</p>

          <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
            {[t.findDonorBtn, t.becomeDonorBtn].map((text, i) => (
              <button key={i} style={{
                padding: "12px 25px",
                borderRadius: "8px",
                border: "2px solid #fff",
                background: "transparent",
                color: "#fff",
                cursor: "pointer",
                transition: "0.3s",
                fontFamily: "inherit"
              }}
              onMouseEnter={e => e.target.style.background = "#D32F2F"}
              onMouseLeave={e => e.target.style.background = "transparent"}>
                {text}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 20px", textAlign: "center" }}>
        <h2>{t.howItWorks}</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "60px", marginTop: "30px" }}>
          {t.steps.map((step, i) => <div key={i}>{i + 1}. {step}</div>)}
        </div>
      </section>

      {/* IMPACT */}
      <section style={{ background: dark ? "#1E1E1E" : "#FFE5E0", padding: "70px", textAlign: "center" }}>
        <h2>{t.ourImpact}</h2>
        <div style={{ display: "flex", justifyContent: "center", gap: "60px", marginTop: "30px" }}>
          <div><h3>1250+</h3><p>{t.donors}</p></div>
          <div><h3>480</h3><p>{t.donations}</p></div>
          <div><h3>20</h3><p>{t.cities}</p></div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#D32F2F", color: "#fff", padding: "20px", textAlign: "center" }}>
        © 2026 Redora
      </footer>

      {/* FLOAT BUTTON */}
      <button onClick={() => setOpen(!open)} style={{
        position: "fixed",
        bottom: "30px",
        right: "30px",
        width: "65px",
        height: "65px",
        borderRadius: "50%",
        background: "#D32F2F",
        border: "none",
        cursor: "pointer",
        zIndex: 1000,
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
        {open ? "✖" : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,5px)", gap: "4px" }}>
            {[...Array(9)].map((_, i) => (
              <span key={i} style={{ width: "5px", height: "5px", background: "#fff", borderRadius: "50%" }}/>
            ))}
          </div>
        )}
      </button>

      {/* OVERLAY */}
      {open && <div onClick={() => setOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.3)", zIndex: 998 }} />}

      {/* PANEL */}
      <div style={{ position: "fixed", top: 0, right: open ? "0" : "-340px", width: "340px", height: "100%", padding: "25px", background: dark ? "#1E1E1E" : "#FFF7F5", transition: "0.4s", zIndex: 999, fontFamily: "inherit" }}>
        <h2 style={{ color: "#D32F2F" }}>{t.settings}</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "15px", marginTop: "20px" }}>
          <div style={cardStyle}>
            <span>🌙 Theme</span>
            <div onClick={() => setDark(!dark)} style={toggleStyle(dark)}>
              <div style={toggleCircle(dark)} />
            </div>
          </div>

          <div style={cardStyle}>
            <span>🔤 Font</span>
            <div>
              <button onClick={() => setFontSize(fontSize - 1)}>-</button>
              <span style={{ margin: "0 8px" }}>{fontSize}</span>
              <button onClick={() => setFontSize(fontSize + 1)}>+</button>
            </div>
          </div>

          {/* LANGUAGE DROPDOWN */}
          <div style={cardStyle}>
            <span>🌐 Language</span>
            <div ref={langRef} style={{ position: "relative", width: langWidth, fontFamily: "inherit" }}>
              <div onClick={() => setLangOpen(!langOpen)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%", padding: "10px 12px", borderRadius: "8px", border: "1px solid #ccc", background: dark ? "#2A2A2A" : "#fff", color: dark ? "#fff" : "#000", fontWeight: 500, cursor: "pointer", fontFamily: "inherit" }}>
                <span>{translations[lang].name}</span>
                <span>▼</span>
              </div>

              {langOpen && (
                <div style={{ position: "absolute", top: "100%", left: 0, width: "100%", marginTop: "4px", background: dark ? "#2A2A2A" : "#fff", border: "1px solid #ccc", borderRadius: "8px", boxShadow: "0 5px 15px rgba(0,0,0,0.15)", zIndex: 1000, overflow: "hidden", fontFamily: "inherit" }}>
                  {Object.keys(translations).map(l => (
                    <div key={l} onClick={() => { setLang(l); setLangOpen(false); }}
                      style={{ padding: "10px 12px", cursor: "pointer", background: lang === l ? "#D32F2F" : "transparent", color: lang === l ? "#fff" : dark ? "#fff" : "#000", fontWeight: lang === l ? 600 : 400, transition: "background 0.2s", fontFamily: "inherit" }}
                      onMouseEnter={e => e.currentTarget.style.background = dark ? "#444" : "#eee"}
                      onMouseLeave={e => e.currentTarget.style.background = lang === l ? "#D32F2F" : "transparent"}>
                      {translations[l].name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

    </main>
  );
}