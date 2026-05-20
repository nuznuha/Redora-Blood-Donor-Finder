"use client";

import { useState } from "react";

/* ── translations live OUTSIDE the component so they're never undefined ── */
const translations = {
  en: {
    badge: "🔥 Life-saving Network",
    title: "Find Blood Donors Instantly",
    subtitle:
      "A beautiful network connecting lifesavers with those in need — fast, smart, global.",
    cta1: "Find Donor",
    cta2: "Become Donor",
    search: "Search blood group, city or hospital...",
    searchBtn: "Search",
    nav: {
      home: "Home",
      donors: "Donors",
      about: "About",
      login: "Login",
    },
    stats: [
      ["12K+", "Registered Donors"],
      ["3.8K+", "Lives Saved"],
      ["24/7", "Emergency Support"],
    ],
    featuresTitle: "Why Choose Redora?",
    featuresSubtitle: "Smart technology built for emergency blood support.",
    features: [
      { icon: "⚡", title: "Instant Search",    text: "Find donors nearby within seconds." },
      { icon: "🩸", title: "Verified Donors",   text: "Safe and trusted donor network." },
      { icon: "📍", title: "Location Based",    text: "Smart matching based on your location." },
    ],
    footer: {
      brand:        "A smart blood donation network connecting lifesavers with people in emergency situations.",
      platform:     "Platform",
      platformLinks: ["Home", "Donors", "Become Donor"],
      support:      "Support",
      supportLinks: ["Help", "Contact", "FAQ"],
      legal:        "Legal",
      legalLinks:   ["Privacy", "Terms"],
      tagline:      "Built to save lives ❤️",
    },
    settings: {
      theme:    "Theme",
      dark:     "Dark",
      light:    "Light",
      language: "Language",
      fontSize: "Font Size",
    },
  },

  bn: {
    badge: "🔥 জীবন রক্ষাকারী নেটওয়ার্ক",
    title: "তাৎক্ষণিক রক্তদাতা খুঁজুন",
    subtitle: "জীবন বাঁচাতে দ্রুত সংযোগ তৈরি করুন।",
    cta1: "ডোনার খুঁজুন",
    cta2: "ডোনার হোন",
    search: "রক্তের গ্রুপ, শহর বা হাসপাতাল লিখুন...",
    searchBtn: "খুঁজুন",
    nav: {
      home:   "হোম",
      donors: "ডোনার",
      about:  "আমাদের সম্পর্কে",
      login:  "লগইন",
    },
    stats: [
      ["১২হা+", "নিবন্ধিত ডোনার"],
      ["৩.৮হা+", "বাঁচানো জীবন"],
      ["২৪/৭",  "জরুরি সহায়তা"],
    ],
    featuresTitle:    "কেন রেডোরা বেছে নেবেন?",
    featuresSubtitle: "জরুরি রক্ত সহায়তার জন্য স্মার্ট প্রযুক্তি।",
    features: [
      { icon: "⚡", title: "তাৎক্ষণিক অনুসন্ধান", text: "কয়েক সেকেন্ডে কাছের ডোনার খুঁজুন।" },
      { icon: "🩸", title: "যাচাইকৃত ডোনার",      text: "নিরাপদ ও বিশ্বস্ত ডোনার নেটওয়ার্ক।" },
      { icon: "📍", title: "লোকেশন ভিত্তিক",      text: "আপনার অবস্থান অনুযায়ী স্মার্ট ম্যাচিং।" },
    ],
    footer: {
      brand:        "একটি স্মার্ট রক্তদান নেটওয়ার্ক যা জরুরি পরিস্থিতিতে জীবন রক্ষাকারীদের সংযুক্ত করে।",
      platform:     "প্ল্যাটফর্ম",
      platformLinks: ["হোম", "ডোনার", "ডোনার হোন"],
      support:      "সহায়তা",
      supportLinks: ["সাহায্য", "যোগাযোগ", "প্রশ্নোত্তর"],
      legal:        "আইনি",
      legalLinks:   ["গোপনীয়তা", "শর্তাবলী"],
      tagline:      "জীবন বাঁচাতে তৈরি ❤️",
    },
    settings: {
      theme:    "থিম",
      dark:     "অন্ধকার",
      light:    "আলো",
      language: "ভাষা",
      fontSize: "ফন্ট সাইজ",
    },
  },
};

export default function Home() {
  const [dark, setDark] = useState(true);
  const [lang, setLang] = useState("en");
  const [fontSize, setFontSize] = useState(16);
  const [open, setOpen] = useState(false);

  /* t is now safe — translations is already defined above */
  const t = translations[lang];

  const theme = {
    bg: dark
      ? "radial-gradient(circle at top, #1b1b2f, #0b0f1a 60%, #05060a)"
      : "linear-gradient(135deg, #fff7f7, #fdf2ff, #eef4ff)",
    text:    dark ? "#ffffff" : "#111827",
    card:    dark ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.75)",
    border:  dark ? "1px solid rgba(255,255,255,0.06)" : "1px solid rgba(0,0,0,0.06)",
    primary: "#ff2d55",
  };

  return (
    <div
      style={{
        fontSize,
        background: theme.bg,
        color: theme.text,
        minHeight: "100vh",
        overflowX: "hidden",
        position: "relative",
        fontFamily: "system-ui",
      }}
    >
      {/* BACKGROUND ORBS */}
      <div style={orbStyle("#ff2d55", "120px", "10%", "15%")} />
      <div style={orbStyle("#7c4dff", "180px", "60%", "70%")} />
      <div style={orbStyle("#00d4ff", "140px", "40%", "40%")} />

      {/* NAVBAR */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "22px 50px",
          position: "sticky",
          top: 0,
          zIndex: 50,
          backdropFilter: "blur(18px)",
          background: dark ? "rgba(10,10,15,0.45)" : "rgba(255,255,255,0.72)",
          borderBottom: dark
            ? "1px solid rgba(255,255,255,0.05)"
            : "1px solid rgba(0,0,0,0.05)",
          boxShadow: dark
            ? "0 4px 30px rgba(0,0,0,0.25)"
            : "0 4px 20px rgba(0,0,0,0.06)",
        }}
      >
        {/* LOGO */}
        <h2
          style={{
            fontWeight: 900,
            color: "#ff2d55",
            letterSpacing: 1,
            fontSize: 20,
            cursor: "pointer",
          }}
        >
          REDORA
        </h2>

        {/* NAV LINKS */}
        <div style={{ display: "flex", gap: 30, alignItems: "center", fontWeight: 600 }}>
          <a style={{ color: "#ff2d55", cursor: "pointer", transition: "0.3s", textDecoration: "none" }}>
            {t.nav.home}
          </a>

          {[t.nav.donors, t.nav.about, t.nav.login].map((label) => (
            <a
              key={label}
              style={{ color: dark ? "#ffffff" : "#111827", cursor: "pointer", transition: "0.3s", textDecoration: "none" }}
              onMouseEnter={(e) => { e.target.style.color = "#ff2d55"; }}
              onMouseLeave={(e) => { e.target.style.color = dark ? "#ffffff" : "#111827"; }}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{ textAlign: "center", padding: "120px 20px 0", position: "relative", zIndex: 2 }}
      >
        <div style={badgeStyle}>{t.badge}</div>

        <h1
          style={{
            fontSize: "clamp(34px, 5vw, 60px)",
            fontWeight: 900,
            lineHeight: 1.1,
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          {t.title}
        </h1>

        <p style={{ opacity: 0.8, maxWidth: 650, margin: "24px auto", lineHeight: 1.7, fontSize: 18 }}>
          {t.subtitle}
        </p>

        {/* SEARCH */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: 35 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 16,
              overflow: "hidden",
              background: dark ? "rgba(255,255,255,0.06)" : "#ffffff",
              backdropFilter: "blur(14px)",
              border: theme.border,
              boxShadow: dark
                ? "0 10px 40px rgba(0,0,0,0.3)"
                : "0 10px 30px rgba(0,0,0,0.08)",
            }}
          >
            <input
              placeholder={t.search}
              style={{
                width: 380,
                padding: "16px 18px",
                border: "none",
                outline: "none",
                fontSize: 16,
                background: "transparent",
                color: theme.text,
              }}
            />

            <button
              style={searchBtn}
              onMouseEnter={(e) => { e.target.style.background = "#ff1744"; }}
              onMouseLeave={(e) => { e.target.style.background = "#ff2d55"; }}
            >
              {t.searchBtn}
            </button>
          </div>
        </div>

        {/* CTA BUTTONS */}
        <div
          style={{ marginTop: 30, display: "flex", justifyContent: "center", gap: 18, flexWrap: "wrap" }}
        >
          <button
            style={primaryBtn}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px) scale(1.03)";
              e.target.style.boxShadow = "0 15px 35px rgba(255,45,85,0.45)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 10px 25px rgba(255,45,85,0.3)";
            }}
          >
            {t.cta1}
          </button>

          <button
            style={primaryBtn}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-3px) scale(1.03)";
              e.target.style.boxShadow = "0 15px 35px rgba(255,45,85,0.45)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 10px 25px rgba(255,45,85,0.3)";
            }}
          >
            {t.cta2}
          </button>
        </div>
      </section>

      {/* STATS SECTION */}
      <section
        style={{
          marginTop: 140,
          padding: "0 60px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: 25,
          position: "relative",
          zIndex: 2,
        }}
      >
        {t.stats.map((item, i) => (
          <div
            key={i}
            style={{
              padding: 30,
              borderRadius: 24,
              background: theme.card,
              backdropFilter: "blur(16px)",
              border: theme.border,
              boxShadow: dark
                ? "0 10px 30px rgba(0,0,0,0.25)"
                : "0 10px 25px rgba(0,0,0,0.06)",
            }}
          >
            <h2 style={{ fontSize: 40, color: theme.primary, marginBottom: 10 }}>{item[0]}</h2>
            <p style={{ opacity: 0.75 }}>{item[1]}</p>
          </div>
        ))}
      </section>

      {/* FEATURES SECTION */}
      <section
        style={{ marginTop: 140, padding: "0 60px", position: "relative", zIndex: 2 }}
      >
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <h2 style={{ fontSize: 42, fontWeight: 800, marginBottom: 15 }}>
            {t.featuresTitle}
          </h2>
          <p style={{ opacity: 0.75 }}>{t.featuresSubtitle}</p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))",
            gap: 25,
          }}
        >
          {t.features.map((item, i) => (
            <div
              key={i}
              style={{
                padding: 30,
                borderRadius: 26,
                background: theme.card,
                backdropFilter: "blur(14px)",
                border: theme.border,
              }}
            >
              <div style={{ fontSize: 40 }}>{item.icon}</div>
              <h3 style={{ marginTop: 20, marginBottom: 12, fontSize: 24 }}>{item.title}</h3>
              <p style={{ opacity: 0.75, lineHeight: 1.7 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          marginTop: 160,
          width: "100%",
          background: dark ? "rgba(5, 6, 10, 0.9)" : "rgba(255,255,255,0.9)",
          borderTop: dark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid rgba(0,0,0,0.08)",
          padding: "70px 60px 30px",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {/* TOP SECTION */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 50,
              flexWrap: "wrap",
              paddingBottom: 40,
              borderBottom: dark
                ? "1px solid rgba(255,255,255,0.06)"
                : "1px solid rgba(0,0,0,0.06)",
            }}
          >
            {/* BRAND */}
            <div style={{ maxWidth: 320 }}>
              <h2 style={{ color: "#ff2d55", fontSize: 28, fontWeight: 900, marginBottom: 10 }}>
                REDORA
              </h2>
              <p style={{ opacity: 0.75, lineHeight: 1.6 }}>{t.footer.brand}</p>
            </div>

            {/* LINKS */}
            <div style={{ display: "flex", gap: 60, flexWrap: "wrap" }}>
              <div style={footerColumn}>
                <h4 style={footerTitle}>{t.footer.platform}</h4>
                {t.footer.platformLinks.map((l) => <a key={l} style={footerLink}>{l}</a>)}
              </div>

              <div style={footerColumn}>
                <h4 style={footerTitle}>{t.footer.support}</h4>
                {t.footer.supportLinks.map((l) => <a key={l} style={footerLink}>{l}</a>)}
              </div>

              <div style={footerColumn}>
                <h4 style={footerTitle}>{t.footer.legal}</h4>
                {t.footer.legalLinks.map((l) => <a key={l} style={footerLink}>{l}</a>)}
              </div>
            </div>
          </div>

          {/* BOTTOM BAR */}
          <div
            style={{
              marginTop: 25,
              display: "flex",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 10,
              fontSize: 14,
              opacity: 0.7,
            }}
          >
            <span>© {new Date().getFullYear()} REDORA. {lang === "bn" ? "সর্বস্বত্ব সংরক্ষিত।" : "All rights reserved."}</span>
            <span>{t.footer.tagline}</span>
          </div>
        </div>
      </footer>

      {/* FLOATING SETTINGS */}
      <div style={{ position: "fixed", bottom: 30, right: 30, zIndex: 100 }}>
        {open && (
          <div style={panelStyle}>
            <div style={settingItem}>
              <span>{t.settings.theme}</span>
              <button onClick={() => setDark(!dark)} style={settingBtn}>
                {dark ? t.settings.dark : t.settings.light}
              </button>
            </div>

            <div style={settingItem}>
              <span>{t.settings.language}</span>
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                style={selectStyle}
              >
                <option value="en">English</option>
                <option value="bn">বাংলা</option>
              </select>
            </div>

            <div style={settingItem}>
              <span>{t.settings.fontSize}</span>
              <input
                type="range"
                min="14"
                max="22"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
              />
            </div>
          </div>
        )}

        <button style={fabStyle} onClick={() => setOpen(!open)}>⚙</button>
      </div>
    </div>
  );
}

/* ---------------- STYLES ---------------- */

const primaryBtn = {
  padding: "14px 26px",
  borderRadius: 14,
  border: "none",
  background: "linear-gradient(135deg,#ff2d55,#ff7a59)",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 16,
  transition: "all 0.3s ease",
  boxShadow: "0 10px 25px rgba(255,45,85,0.3)",
};

const searchBtn = {
  padding: "16px 22px",
  border: "none",
  background: "#ff2d55",
  color: "#fff",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 15,
};

const fabStyle = {
  width: 62,
  height: 62,
  borderRadius: "50%",
  border: "none",
  background: "linear-gradient(135deg,#ff2d55,#ff7a59)",
  color: "#fff",
  fontSize: 24,
  cursor: "pointer",
  boxShadow: "0 10px 30px rgba(255,45,85,0.35)",
};

const panelStyle = {
  marginBottom: 16,
  background: "rgba(15,15,20,0.78)",
  backdropFilter: "blur(18px)",
  padding: 18,
  borderRadius: 20,
  display: "flex",
  flexDirection: "column",
  gap: 16,
  color: "#fff",
  width: 230,
  boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
};

const settingItem = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  gap: 12,
};

const settingBtn = {
  border: "none",
  padding: "8px 12px",
  borderRadius: 10,
  cursor: "pointer",
};

const selectStyle = {
  padding: "8px 10px",
  borderRadius: 10,
  border: "none",
  outline: "none",
  background: "#ffffff",
  color: "#111827",
  fontWeight: 500,
  cursor: "pointer",
};

const badgeStyle = {
  display: "inline-block",
  padding: "10px 18px",
  borderRadius: 999,
  background: "rgba(255,45,85,0.15)",
  color: "#ff2d55",
  marginBottom: 28,
  fontWeight: 600,
};

function orbStyle(color, size, top, left) {
  return {
    position: "absolute",
    width: size,
    height: size,
    top,
    left,
    background: color,
    filter: "blur(120px)",
    opacity: 0.35,
    borderRadius: "50%",
    zIndex: -1,
    pointerEvents: "none",
  };
}

const footerColumn = {
  display: "flex",
  flexDirection: "column",
  gap: 10,
  minWidth: 120,
};

const footerTitle = {
  fontSize: 14,
  fontWeight: 700,
  marginBottom: 8,
  color: "#ff2d55",
};

const footerLink = {
  cursor: "pointer",
  opacity: 0.7,
  transition: "0.3s",
};