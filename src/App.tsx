import React, { useState, useEffect } from "react"

// ─── GOOGLE FONTS ─────────────────────────────────────────────────────────────
const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Cinzel:wght@400;500;600&family=Jost:wght@300;400;500&display=swap');`

const BASE_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  @keyframes fadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes shimmer { 0% { background-position:-200% center; } 100% { background-position:200% center; } }
`

// ─── NAV LINKS ────────────────────────────────────────────────────────────────
const NAV_LINKS = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Practice Areas", href: "#practice" },
    { label: "Our Team", href: "#team" },
    { label: "Contact", href: "#contact" },
]

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
    const [scrolled, setScrolled] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)
    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 40)
        window.addEventListener("scroll", fn)
        return () => window.removeEventListener("scroll", fn)
    }, [])
    return (
        <nav
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                zIndex: 1000,
                backgroundColor: scrolled
                    ? "rgba(8,15,30,0.97)"
                    : "transparent",
                backdropFilter: scrolled ? "blur(12px)" : "none",
                borderBottom: scrolled
                    ? "1px solid rgba(201,168,76,0.15)"
                    : "none",
                transition: "all 0.4s ease",
                padding: "0 48px",
            }}
        >
            <div
                style={{
                    maxWidth: 1280,
                    margin: "0 auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    height: 80,
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <img
                        src="https://lfnglobal.com/wp-content/uploads/2025/01/logo-philipines-1024x1024.jpg"
                        alt="FAD Logo"
                        style={{
                            width: 46,
                            height: 46,
                            borderRadius: "50%",
                            border: "2px solid rgba(201,168,76,0.6)",
                            objectFit: "cover",
                        }}
                    />
                    <div>
                        <div
                            style={{
                                fontFamily: "'Cinzel',serif",
                                fontSize: 16,
                                fontWeight: 600,
                                color: "#C9A84C",
                                letterSpacing: "0.08em",
                                lineHeight: 1.1,
                            }}
                        >
                            FAD
                        </div>
                        <div
                            style={{
                                fontFamily: "'Cormorant Garamond',serif",
                                fontSize: 10,
                                color: "rgba(245,240,232,0.55)",
                                letterSpacing: "0.2em",
                                textTransform: "uppercase" as const,
                            }}
                        >
                            Flaminiano Arroyo & Dueñas
                        </div>
                    </div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            style={{
                                fontFamily: "'Jost',sans-serif",
                                fontSize: 12,
                                color: "rgba(245,240,232,0.75)",
                                textDecoration: "none",
                                letterSpacing: "0.18em",
                                textTransform: "uppercase" as const,
                                transition: "color 0.2s",
                            }}
                            onMouseEnter={(e) =>
                                (e.currentTarget.style.color = "#C9A84C")
                            }
                            onMouseLeave={(e) =>
                                (e.currentTarget.style.color =
                                    "rgba(245,240,232,0.75)")
                            }
                        >
                            {l.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        style={{
                            fontFamily: "'Jost',sans-serif",
                            fontSize: 11,
                            fontWeight: 500,
                            color: "#080F1E",
                            backgroundColor: "#C9A84C",
                            padding: "10px 24px",
                            letterSpacing: "0.18em",
                            textTransform: "uppercase" as const,
                            textDecoration: "none",
                        }}
                        onMouseEnter={(e) =>
                            (e.currentTarget.style.backgroundColor = "#b8973d")
                        }
                        onMouseLeave={(e) =>
                            (e.currentTarget.style.backgroundColor = "#C9A84C")
                        }
                    >
                        Consult
                    </a>
                </div>
            </div>
            {menuOpen && (
                <div
                    style={{
                        backgroundColor: "#080F1E",
                        borderTop: "1px solid rgba(201,168,76,0.15)",
                        padding: "24px 48px",
                        display: "flex",
                        flexDirection: "column" as const,
                        gap: 20,
                    }}
                >
                    {NAV_LINKS.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            onClick={() => setMenuOpen(false)}
                            style={{
                                fontFamily: "'Jost',sans-serif",
                                fontSize: 13,
                                color: "rgba(245,240,232,0.75)",
                                textDecoration: "none",
                                letterSpacing: "0.18em",
                                textTransform: "uppercase" as const,
                            }}
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
    return (
        <footer
            style={{
                backgroundColor: "#050C1A",
                borderTop: "1px solid rgba(201,168,76,0.2)",
                padding: "80px 48px 40px",
            }}
        >
            <div style={{ maxWidth: 1280, margin: "0 auto" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1fr 1fr 1.5fr",
                        gap: 60,
                        marginBottom: 64,
                    }}
                >
                    <div>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 14,
                                marginBottom: 24,
                            }}
                        >
                            <img
                                src="https://lfnglobal.com/wp-content/uploads/2025/01/logo-philipines-1024x1024.jpg"
                                alt="FAD"
                                style={{
                                    width: 50,
                                    height: 50,
                                    borderRadius: "50%",
                                    border: "2px solid rgba(201,168,76,0.5)",
                                    objectFit: "cover",
                                }}
                            />
                            <div>
                                <div
                                    style={{
                                        fontFamily: "'Cinzel',serif",
                                        fontSize: 18,
                                        fontWeight: 600,
                                        color: "#C9A84C",
                                    }}
                                >
                                    FAD
                                </div>
                                <div
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: 10,
                                        color: "rgba(245,240,232,0.4)",
                                        letterSpacing: "0.2em",
                                        textTransform: "uppercase" as const,
                                    }}
                                >
                                    Flaminiano Arroyo & Dueñas
                                </div>
                            </div>
                        </div>
                        <p
                            style={{
                                fontFamily: "'Cormorant Garamond',serif",
                                fontSize: 16,
                                lineHeight: 1.8,
                                color: "rgba(245,240,232,0.5)",
                                maxWidth: 320,
                                fontStyle: "italic",
                            }}
                        >
                            Committed to delivering practical, personalized,
                            proactive, and high-quality legal service at a
                            reasonable cost.
                        </p>
                    </div>
                    <div>
                        <h4
                            style={{
                                fontFamily: "'Cinzel',serif",
                                fontSize: 11,
                                color: "#C9A84C",
                                letterSpacing: "0.2em",
                                textTransform: "uppercase" as const,
                                marginBottom: 24,
                            }}
                        >
                            Navigation
                        </h4>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column" as const,
                                gap: 14,
                            }}
                        >
                            {[
                                "Home",
                                "About",
                                "Practice Areas",
                                "Our Team",
                                "Contact",
                            ].map((item) => (
                                <a
                                    key={item}
                                    href={`#${item.toLowerCase().replace(" ", "-")}`}
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 13,
                                        color: "rgba(245,240,232,0.5)",
                                        textDecoration: "none",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.color =
                                            "#C9A84C")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.color =
                                            "rgba(245,240,232,0.5)")
                                    }
                                >
                                    {item}
                                </a>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4
                            style={{
                                fontFamily: "'Cinzel',serif",
                                fontSize: 11,
                                color: "#C9A84C",
                                letterSpacing: "0.2em",
                                textTransform: "uppercase" as const,
                                marginBottom: 24,
                            }}
                        >
                            Practice Areas
                        </h4>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column" as const,
                                gap: 14,
                            }}
                        >
                            {[
                                "Dispute Resolution",
                                "Employment Law",
                                "Corporate Law",
                                "Natural Resources",
                                "Intellectual Property",
                                "Immigration",
                            ].map((item) => (
                                <span
                                    key={item}
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 13,
                                        color: "rgba(245,240,232,0.5)",
                                    }}
                                >
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4
                            style={{
                                fontFamily: "'Cinzel',serif",
                                fontSize: 11,
                                color: "#C9A84C",
                                letterSpacing: "0.2em",
                                textTransform: "uppercase" as const,
                                marginBottom: 24,
                            }}
                        >
                            Contact
                        </h4>
                        <div
                            style={{
                                display: "flex",
                                flexDirection: "column" as const,
                                gap: 16,
                            }}
                        >
                            <p
                                style={{
                                    fontFamily: "'Jost',sans-serif",
                                    fontSize: 13,
                                    lineHeight: 1.7,
                                    color: "rgba(245,240,232,0.5)",
                                    margin: 0,
                                }}
                            >
                                1002 One Corporate Centre
                                <br />
                                Meralco Ave. cor. Doña Julia Vargas Ave.
                                <br />
                                Ortigas Center, Pasig City
                                <br />
                                Philippines 1605
                            </p>
                            <a
                                href="tel:+6325848461"
                                style={{
                                    fontFamily: "'Jost',sans-serif",
                                    fontSize: 13,
                                    color: "rgba(245,240,232,0.5)",
                                    textDecoration: "none",
                                }}
                            >
                                +63 2 584 8461
                            </a>
                            <a
                                href="https://www.fadslaw.com"
                                target="_blank"
                                rel="noreferrer"
                                style={{
                                    fontFamily: "'Jost',sans-serif",
                                    fontSize: 13,
                                    color: "rgba(245,240,232,0.5)",
                                    textDecoration: "none",
                                }}
                            >
                                www.fadslaw.com
                            </a>
                        </div>
                    </div>
                </div>
                <div
                    style={{
                        borderTop: "1px solid rgba(201,168,76,0.1)",
                        paddingTop: 32,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <p
                        style={{
                            fontFamily: "'Jost',sans-serif",
                            fontSize: 12,
                            color: "rgba(245,240,232,0.3)",
                        }}
                    >
                        © {new Date().getFullYear()} Flaminiano Arroyo &
                        Dueñas. All rights reserved.
                    </p>
                    <p
                        style={{
                            fontFamily: "'Cormorant Garamond',serif",
                            fontSize: 13,
                            color: "rgba(245,240,232,0.3)",
                            fontStyle: "italic",
                        }}
                    >
                        Member of The Law Firm Network
                    </p>
                </div>
            </div>
        </footer>
    )
}

// ─── DATA ─────────────────────────────────────────────────────────────────────
const PRACTICE_AREAS = [
    {
        icon: "⚖",
        title: "Dispute Resolution",
        desc: "Complex commercial, civil, and criminal litigation across all courts in the Philippines, with extensive domestic and international arbitration expertise.",
    },
    {
        icon: "🏢",
        title: "Corporate Law",
        desc: "Comprehensive corporate legal services including corporate rehabilitation, bankruptcy, financial restructuring, and creditors' rights.",
    },
    {
        icon: "👥",
        title: "Employment Law",
        desc: "Full-spectrum employment legal counsel, handling labor disputes and ensuring compliance across diverse industry sectors.",
    },
    {
        icon: "⛏",
        title: "Natural Resources",
        desc: "Legal expertise in mining, oil & gas, and energy sectors, serving clients across the full natural resources value chain.",
    },
    {
        icon: "💡",
        title: "Intellectual Property",
        desc: "Protecting innovation and brand equity through comprehensive IP strategy, registration, enforcement, and dispute resolution.",
    },
    {
        icon: "✈",
        title: "Aviation & Immigration",
        desc: "Specialized practice in aviation administrative cases and immigration law, with deep experience before the Civil Aeronautics Board.",
    },
]

const INDUSTRIES = [
    "Steel",
    "Aviation",
    "Construction",
    "Energy",
    "Information Technology",
    "Mining",
    "Oil & Gas",
    "Pharmaceuticals",
    "Transportation",
    "Logistics",
]

const PARTNERS = [
    {
        name: "Laurence B. Arroyo",
        img: "https://lfnglobal.com/wp-content/uploads/2024/05/Laurence-LFN.jpg",
        focus: "Dispute Resolution & Arbitration",
        phone: "+63915 701 4762",
        bio: "Former partner of Baker & McKenzie's Dispute Resolution Practice Group. Currently teaches Evidence and Trial Technique at Ateneo de Manila University School of Law. Recognized by Chambers Asia and AP Legal 500.",
    },
    {
        name: "Alejandre C. Dueñas II",
        img: "https://lfnglobal.com/wp-content/uploads/2024/05/Alejandre-LFN.jpg",
        focus: "Litigation & Aviation Law",
        phone: "+63920 961 5248",
        bio: "Former partner of Baker & McKenzie's Dispute Resolution Practice Group. Specialist in aviation administrative cases before the Civil Aeronautics Board of the Philippines.",
    },
]

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
export default function HomePage() {
    const [visible, setVisible] = useState(false)
    useEffect(() => {
        const t = setTimeout(() => setVisible(true), 100)
        return () => clearTimeout(t)
    }, [])

    return (
        <>
            <style>{FONTS + BASE_CSS}</style>
            <div
                style={{
                    backgroundColor: "#080F1E",
                    minHeight: "100vh",
                    overflowX: "hidden",
                    color: "#F5F0E8",
                }}
            >
                <Navbar />

                {/* ── HERO ── */}
                <section
                    id="home"
                    style={{
                        position: "relative",
                        minHeight: "100vh",
                        display: "flex",
                        alignItems: "center",
                        overflow: "hidden",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background:
                                "radial-gradient(ellipse 80% 60% at 60% 50%, rgba(201,168,76,0.06) 0%, transparent 70%), linear-gradient(135deg,#060C1A 0%,#0D1A30 50%,#080F1E 100%)",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            top: 100,
                            right: 80,
                            width: 200,
                            height: 200,
                            border: "1px solid rgba(201,168,76,0.12)",
                            transform: "rotate(15deg)",
                            opacity: visible ? 1 : 0,
                            transition: "opacity 1.5s ease 0.5s",
                        }}
                    />
                    <div
                        style={{
                            position: "absolute",
                            top: 130,
                            right: 110,
                            width: 200,
                            height: 200,
                            border: "1px solid rgba(201,168,76,0.07)",
                            transform: "rotate(30deg)",
                            opacity: visible ? 1 : 0,
                            transition: "opacity 1.5s ease 0.7s",
                        }}
                    />

                    <div
                        style={{
                            position: "relative",
                            maxWidth: 1280,
                            margin: "0 auto",
                            padding: "0 48px",
                            width: "100%",
                        }}
                    >
                        <div style={{ maxWidth: 780 }}>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 16,
                                    marginBottom: 36,
                                    opacity: visible ? 1 : 0,
                                    animation: visible
                                        ? "fadeIn 0.8s ease 0.2s both"
                                        : "none",
                                }}
                            >
                                <div
                                    style={{
                                        width: 40,
                                        height: 1,
                                        backgroundColor: "#C9A84C",
                                    }}
                                />
                                <span
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 11,
                                        color: "#C9A84C",
                                        letterSpacing: "0.35em",
                                        textTransform: "uppercase" as const,
                                    }}
                                >
                                    Philippines · Ortigas Center
                                </span>
                            </div>

                            <h1
                                style={{
                                    fontFamily: "'Cinzel',serif",
                                    fontSize: "clamp(42px,6vw,82px)",
                                    fontWeight: 400,
                                    lineHeight: 1.08,
                                    color: "#F5F0E8",
                                    marginBottom: 32,
                                    opacity: visible ? 1 : 0,
                                    animation: visible
                                        ? "fadeUp 1s ease 0.4s both"
                                        : "none",
                                }}
                            >
                                Flaminiano
                                <br />
                                <span
                                    style={{
                                        background:
                                            "linear-gradient(90deg,#C9A84C,#e8cc7e,#C9A84C)",
                                        backgroundSize: "200% auto",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        animation: "shimmer 4s linear infinite",
                                    }}
                                >
                                    Arroyo & Dueñas
                                </span>
                            </h1>

                            <p
                                style={{
                                    fontFamily: "'Cormorant Garamond',serif",
                                    fontSize: "clamp(18px,2vw,24px)",
                                    fontStyle: "italic",
                                    fontWeight: 300,
                                    color: "rgba(245,240,232,0.65)",
                                    lineHeight: 1.6,
                                    maxWidth: 580,
                                    marginBottom: 52,
                                    opacity: visible ? 1 : 0,
                                    animation: visible
                                        ? "fadeUp 1s ease 0.6s both"
                                        : "none",
                                }}
                            >
                                Delivering the personalized, proactive legal
                                counsel of a global firm — at a cost that
                                respects your bottom line.
                            </p>

                            <div
                                style={{
                                    display: "flex",
                                    gap: 20,
                                    flexWrap: "wrap" as const,
                                    opacity: visible ? 1 : 0,
                                    animation: visible
                                        ? "fadeUp 1s ease 0.8s both"
                                        : "none",
                                }}
                            >
                                <a
                                    href="#contact"
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 12,
                                        fontWeight: 500,
                                        letterSpacing: "0.2em",
                                        textTransform: "uppercase" as const,
                                        color: "#080F1E",
                                        backgroundColor: "#C9A84C",
                                        padding: "16px 40px",
                                        textDecoration: "none",
                                        transition:
                                            "background 0.25s,transform 0.2s",
                                        display: "inline-block",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.backgroundColor =
                                            "#b8973d"
                                        e.currentTarget.style.transform =
                                            "translateY(-2px)"
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.backgroundColor =
                                            "#C9A84C"
                                        e.currentTarget.style.transform =
                                            "translateY(0)"
                                    }}
                                >
                                    Request Consultation
                                </a>
                                <a
                                    href="#practice"
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 12,
                                        letterSpacing: "0.2em",
                                        textTransform: "uppercase" as const,
                                        color: "#C9A84C",
                                        border: "1px solid rgba(201,168,76,0.4)",
                                        padding: "16px 40px",
                                        textDecoration: "none",
                                        transition:
                                            "border-color 0.25s,background 0.25s",
                                        display: "inline-block",
                                    }}
                                    onMouseEnter={(e) => {
                                        e.currentTarget.style.borderColor =
                                            "#C9A84C"
                                        e.currentTarget.style.backgroundColor =
                                            "rgba(201,168,76,0.05)"
                                    }}
                                    onMouseLeave={(e) => {
                                        e.currentTarget.style.borderColor =
                                            "rgba(201,168,76,0.4)"
                                        e.currentTarget.style.backgroundColor =
                                            "transparent"
                                    }}
                                >
                                    Our Practice
                                </a>
                            </div>
                        </div>
                    </div>

                    <div
                        style={{
                            position: "absolute",
                            bottom: 48,
                            left: "50%",
                            transform: "translateX(-50%)",
                            display: "flex",
                            flexDirection: "column" as const,
                            alignItems: "center",
                            gap: 8,
                            opacity: 0.5,
                            animation: visible
                                ? "fadeIn 1s ease 1.2s both"
                                : "none",
                        }}
                    >
                        <span
                            style={{
                                fontFamily: "'Jost',sans-serif",
                                fontSize: 10,
                                letterSpacing: "0.3em",
                                color: "#C9A84C",
                                textTransform: "uppercase" as const,
                            }}
                        >
                            Scroll
                        </span>
                        <div
                            style={{
                                width: 1,
                                height: 40,
                                backgroundColor: "#C9A84C",
                            }}
                        />
                    </div>
                </section>

                {/* ── ABOUT STRIP ── */}
                <section
                    id="about"
                    style={{
                        backgroundColor: "#0A1220",
                        borderTop: "1px solid rgba(201,168,76,0.1)",
                        borderBottom: "1px solid rgba(201,168,76,0.1)",
                        padding: "100px 48px",
                    }}
                >
                    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 80,
                                alignItems: "center",
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 16,
                                        marginBottom: 28,
                                    }}
                                >
                                    <div
                                        style={{
                                            width: 40,
                                            height: 1,
                                            backgroundColor: "#C9A84C",
                                        }}
                                    />
                                    <span
                                        style={{
                                            fontFamily: "'Jost',sans-serif",
                                            fontSize: 11,
                                            color: "#C9A84C",
                                            letterSpacing: "0.3em",
                                            textTransform: "uppercase" as const,
                                        }}
                                    >
                                        About the Firm
                                    </span>
                                </div>
                                <h2
                                    style={{
                                        fontFamily: "'Cinzel',serif",
                                        fontSize: "clamp(28px,3vw,44px)",
                                        fontWeight: 400,
                                        color: "#F5F0E8",
                                        lineHeight: 1.2,
                                        marginBottom: 32,
                                    }}
                                >
                                    Value-Driven Legal
                                    <br />
                                    Excellence
                                </h2>
                                <p
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: 18,
                                        lineHeight: 1.9,
                                        color: "rgba(245,240,232,0.65)",
                                        marginBottom: 20,
                                    }}
                                >
                                    FAD is committed to providing clients with
                                    value for their money. With extensive
                                    experience at a global firm, our partners
                                    are well-versed in the needs of
                                    multinational clients across varied
                                    industries.
                                </p>
                                <p
                                    style={{
                                        fontFamily:
                                            "'Cormorant Garamond',serif",
                                        fontSize: 18,
                                        lineHeight: 1.9,
                                        color: "rgba(245,240,232,0.65)",
                                        marginBottom: 40,
                                    }}
                                >
                                    The firm delivers practical, personalized,
                                    and proactive service typically associated
                                    with large law firms — while ensuring that
                                    legal costs remain at a reasonable level.
                                </p>
                                <a
                                    href="#team"
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 11,
                                        letterSpacing: "0.2em",
                                        textTransform: "uppercase" as const,
                                        color: "#C9A84C",
                                        textDecoration: "none",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 12,
                                        borderBottom:
                                            "1px solid rgba(201,168,76,0.3)",
                                        paddingBottom: 4,
                                        transition: "gap 0.2s",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.gap = "20px")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.gap = "12px")
                                    }
                                >
                                    Meet Our Partners →
                                </a>
                            </div>
                            <div
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "1fr 1fr",
                                    gap: 2,
                                }}
                            >
                                {[
                                    { num: "6+", label: "Practice Areas" },
                                    { num: "10+", label: "Industries Served" },
                                    { num: "2", label: "Senior Partners" },
                                    { num: "PH", label: "Philippines" },
                                ].map((stat) => (
                                    <div
                                        key={stat.label}
                                        style={{
                                            backgroundColor:
                                                "rgba(201,168,76,0.03)",
                                            border: "1px solid rgba(201,168,76,0.1)",
                                            padding: "40px 32px",
                                            textAlign: "center" as const,
                                        }}
                                    >
                                        <div
                                            style={{
                                                fontFamily: "'Cinzel',serif",
                                                fontSize: 44,
                                                color: "#C9A84C",
                                                lineHeight: 1,
                                                marginBottom: 12,
                                            }}
                                        >
                                            {stat.num}
                                        </div>
                                        <div
                                            style={{
                                                fontFamily: "'Jost',sans-serif",
                                                fontSize: 11,
                                                color: "rgba(245,240,232,0.45)",
                                                letterSpacing: "0.2em",
                                                textTransform:
                                                    "uppercase" as const,
                                            }}
                                        >
                                            {stat.label}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── PRACTICE AREAS ── */}
                <section
                    id="practice"
                    style={{
                        padding: "120px 48px",
                        backgroundColor: "#080F1E",
                    }}
                >
                    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
                        <div
                            style={{
                                textAlign: "center" as const,
                                marginBottom: 72,
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 16,
                                    marginBottom: 24,
                                }}
                            >
                                <div
                                    style={{
                                        width: 40,
                                        height: 1,
                                        backgroundColor: "#C9A84C",
                                    }}
                                />
                                <span
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 11,
                                        color: "#C9A84C",
                                        letterSpacing: "0.3em",
                                        textTransform: "uppercase" as const,
                                    }}
                                >
                                    Areas of Expertise
                                </span>
                                <div
                                    style={{
                                        width: 40,
                                        height: 1,
                                        backgroundColor: "#C9A84C",
                                    }}
                                />
                            </div>
                            <h2
                                style={{
                                    fontFamily: "'Cinzel',serif",
                                    fontSize: "clamp(28px,3vw,46px)",
                                    fontWeight: 400,
                                    color: "#F5F0E8",
                                }}
                            >
                                Practice Areas
                            </h2>
                        </div>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(3,1fr)",
                                gap: 1,
                                backgroundColor: "rgba(201,168,76,0.08)",
                            }}
                        >
                            {PRACTICE_AREAS.map((area) => (
                                <div
                                    key={area.title}
                                    style={{
                                        backgroundColor: "#080F1E",
                                        padding: "48px 36px",
                                        transition: "background 0.3s",
                                        cursor: "default",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.backgroundColor =
                                            "#0D1625")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.backgroundColor =
                                            "#080F1E")
                                    }
                                >
                                    <div
                                        style={{
                                            fontSize: 28,
                                            marginBottom: 20,
                                            opacity: 0.8,
                                        }}
                                    >
                                        {area.icon}
                                    </div>
                                    <h3
                                        style={{
                                            fontFamily: "'Cinzel',serif",
                                            fontSize: 16,
                                            fontWeight: 500,
                                            color: "#F5F0E8",
                                            marginBottom: 14,
                                            lineHeight: 1.3,
                                        }}
                                    >
                                        {area.title}
                                    </h3>
                                    <div
                                        style={{
                                            width: 32,
                                            height: 1,
                                            backgroundColor: "#C9A84C",
                                            marginBottom: 16,
                                        }}
                                    />
                                    <p
                                        style={{
                                            fontFamily:
                                                "'Cormorant Garamond',serif",
                                            fontSize: 16,
                                            lineHeight: 1.8,
                                            color: "rgba(245,240,232,0.55)",
                                        }}
                                    >
                                        {area.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── INDUSTRIES ── */}
                <section
                    style={{
                        padding: "80px 48px",
                        backgroundColor: "#050C1A",
                        borderTop: "1px solid rgba(201,168,76,0.1)",
                    }}
                >
                    <div
                        style={{
                            maxWidth: 1280,
                            margin: "0 auto",
                            textAlign: "center" as const,
                        }}
                    >
                        <p
                            style={{
                                fontFamily: "'Jost',sans-serif",
                                fontSize: 11,
                                color: "#C9A84C",
                                letterSpacing: "0.35em",
                                textTransform: "uppercase" as const,
                                marginBottom: 36,
                            }}
                        >
                            Industries We Serve
                        </p>
                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap" as const,
                                justifyContent: "center",
                                gap: 12,
                            }}
                        >
                            {INDUSTRIES.map((ind) => (
                                <span
                                    key={ind}
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 12,
                                        color: "rgba(245,240,232,0.5)",
                                        border: "1px solid rgba(201,168,76,0.15)",
                                        padding: "8px 20px",
                                        letterSpacing: "0.1em",
                                        textTransform: "uppercase" as const,
                                    }}
                                >
                                    {ind}
                                </span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── TEAM PREVIEW ── */}
                <section
                    id="team"
                    style={{
                        padding: "120px 48px",
                        backgroundColor: "#080F1E",
                    }}
                >
                    <div style={{ maxWidth: 1280, margin: "0 auto" }}>
                        <div
                            style={{
                                textAlign: "center" as const,
                                marginBottom: 72,
                            }}
                        >
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    gap: 16,
                                    marginBottom: 24,
                                }}
                            >
                                <div
                                    style={{
                                        width: 40,
                                        height: 1,
                                        backgroundColor: "#C9A84C",
                                    }}
                                />
                                <span
                                    style={{
                                        fontFamily: "'Jost',sans-serif",
                                        fontSize: 11,
                                        color: "#C9A84C",
                                        letterSpacing: "0.3em",
                                        textTransform: "uppercase" as const,
                                    }}
                                >
                                    Leadership
                                </span>
                                <div
                                    style={{
                                        width: 40,
                                        height: 1,
                                        backgroundColor: "#C9A84C",
                                    }}
                                />
                            </div>
                            <h2
                                style={{
                                    fontFamily: "'Cinzel',serif",
                                    fontSize: "clamp(28px,3vw,46px)",
                                    fontWeight: 400,
                                    color: "#F5F0E8",
                                }}
                            >
                                Our Partners
                            </h2>
                        </div>
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns: "1fr 1fr",
                                gap: 2,
                            }}
                        >
                            {PARTNERS.map((p) => (
                                <div
                                    key={p.name}
                                    style={{
                                        backgroundColor: "#0A1220",
                                        border: "1px solid rgba(201,168,76,0.08)",
                                        overflow: "hidden",
                                        transition: "border-color 0.3s",
                                    }}
                                    onMouseEnter={(e) =>
                                        (e.currentTarget.style.borderColor =
                                            "rgba(201,168,76,0.3)")
                                    }
                                    onMouseLeave={(e) =>
                                        (e.currentTarget.style.borderColor =
                                            "rgba(201,168,76,0.08)")
                                    }
                                >
                                    <div
                                        style={{
                                            position: "relative",
                                            height: 300,
                                            overflow: "hidden",
                                        }}
                                    >
                                        <img
                                            src={p.img}
                                            alt={p.name}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                objectPosition: "top",
                                                filter: "grayscale(20%) brightness(0.85)",
                                                transition: "transform 0.5s",
                                            }}
                                            onMouseEnter={(e) =>
                                                (e.currentTarget.style.transform =
                                                    "scale(1.04)")
                                            }
                                            onMouseLeave={(e) =>
                                                (e.currentTarget.style.transform =
                                                    "scale(1)")
                                            }
                                        />
                                        <div
                                            style={{
                                                position: "absolute",
                                                bottom: 0,
                                                left: 0,
                                                right: 0,
                                                height: "50%",
                                                background:
                                                    "linear-gradient(transparent,#0A1220)",
                                            }}
                                        />
                                    </div>
                                    <div style={{ padding: "36px 40px" }}>
                                        <div
                                            style={{
                                                fontFamily: "'Jost',sans-serif",
                                                fontSize: 10,
                                                color: "#C9A84C",
                                                letterSpacing: "0.25em",
                                                textTransform:
                                                    "uppercase" as const,
                                                marginBottom: 8,
                                            }}
                                        >
                                            {p.focus}
                                        </div>
                                        <h3
                                            style={{
                                                fontFamily: "'Cinzel',serif",
                                                fontSize: 22,
                                                fontWeight: 400,
                                                color: "#F5F0E8",
                                                marginBottom: 16,
                                            }}
                                        >
                                            {p.name}
                                        </h3>
                                        <p
                                            style={{
                                                fontFamily:
                                                    "'Cormorant Garamond',serif",
                                                fontSize: 16,
                                                lineHeight: 1.8,
                                                color: "rgba(245,240,232,0.6)",
                                                marginBottom: 20,
                                            }}
                                        >
                                            {p.bio}
                                        </p>
                                        <a
                                            href={`tel:${p.phone.replace(/\s/g, "")}`}
                                            style={{
                                                fontFamily: "'Jost',sans-serif",
                                                fontSize: 12,
                                                color: "#C9A84C",
                                                textDecoration: "none",
                                                letterSpacing: "0.1em",
                                            }}
                                        >
                                            ☎ {p.phone}
                                        </a>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ── CTA ── */}
                <section
                    id="contact"
                    style={{
                        padding: "100px 48px",
                        background:
                            "linear-gradient(135deg,#0D1A30 0%,#0A1220 50%,#060C1A 100%)",
                        borderTop: "1px solid rgba(201,168,76,0.15)",
                        textAlign: "center" as const,
                    }}
                >
                    <div style={{ maxWidth: 700, margin: "0 auto" }}>
                        <div
                            style={{
                                fontFamily: "'Jost',sans-serif",
                                fontSize: 11,
                                color: "#C9A84C",
                                letterSpacing: "0.35em",
                                textTransform: "uppercase" as const,
                                marginBottom: 24,
                            }}
                        >
                            Get In Touch
                        </div>
                        <h2
                            style={{
                                fontFamily: "'Cinzel',serif",
                                fontSize: "clamp(28px,3.5vw,48px)",
                                fontWeight: 400,
                                color: "#F5F0E8",
                                lineHeight: 1.2,
                                marginBottom: 24,
                            }}
                        >
                            Ready to Discuss
                            <br />
                            Your Legal Matter?
                        </h2>
                        <p
                            style={{
                                fontFamily: "'Cormorant Garamond',serif",
                                fontSize: 20,
                                fontStyle: "italic",
                                color: "rgba(245,240,232,0.55)",
                                lineHeight: 1.7,
                                marginBottom: 48,
                            }}
                        >
                            Contact us to schedule a consultation with one of
                            our experienced partners. We serve clients across
                            the Philippines and internationally.
                        </p>
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                gap: 20,
                                flexWrap: "wrap" as const,
                            }}
                        >
                            <a
                                href="tel:+6325848461"
                                style={{
                                    fontFamily: "'Jost',sans-serif",
                                    fontSize: 12,
                                    fontWeight: 500,
                                    letterSpacing: "0.18em",
                                    textTransform: "uppercase" as const,
                                    color: "#080F1E",
                                    backgroundColor: "#C9A84C",
                                    padding: "16px 40px",
                                    textDecoration: "none",
                                    display: "inline-block",
                                    transition: "background 0.2s",
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.backgroundColor =
                                        "#b8973d")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.backgroundColor =
                                        "#C9A84C")
                                }
                            >
                                +63 2 584 8461
                            </a>
                            <a
                                href="https://www.fadslaw.com"
                                target="_blank"
                                rel="noreferrer"
                                style={{
                                    fontFamily: "'Jost',sans-serif",
                                    fontSize: 12,
                                    letterSpacing: "0.18em",
                                    textTransform: "uppercase" as const,
                                    color: "#C9A84C",
                                    border: "1px solid rgba(201,168,76,0.4)",
                                    padding: "16px 40px",
                                    textDecoration: "none",
                                    display: "inline-block",
                                    transition: "border-color 0.2s",
                                }}
                                onMouseEnter={(e) =>
                                    (e.currentTarget.style.borderColor =
                                        "#C9A84C")
                                }
                                onMouseLeave={(e) =>
                                    (e.currentTarget.style.borderColor =
                                        "rgba(201,168,76,0.4)")
                                }
                            >
                                Visit Website
                            </a>
                        </div>
                        <p
                            style={{
                                fontFamily: "'Jost',sans-serif",
                                fontSize: 12,
                                color: "rgba(245,240,232,0.35)",
                                marginTop: 48,
                                lineHeight: 1.7,
                            }}
                        >
                            1002 One Corporate Centre, Meralco Ave. cor. Doña
                            Julia Vargas Ave.
                            <br />
                            Ortigas Center, Pasig City, Philippines 1605
                        </p>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    )
}
