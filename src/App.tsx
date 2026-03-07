import { useState, useEffect } from "react";

// ─── Data ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "about", href: "#about" },
  { label: "experience", href: "#experience" },
  { label: "skills", href: "#skills" },
  { label: "certs", href: "#certifications" },
  { label: "contact", href: "#contact" },
];

const EXPERIENCE = [
  {
    title: "IT Security Analyst",
    company: "K-VA-T Food Stores Inc.",
    location: "Abingdon, VA",
    period: "Jul 2019 – Present",
    bullets: [
      "Primary administrator for SentinelOne EDR/XDR across the entire enterprise",
      "Owner and administrator of Rapid7 InsightVM vulnerability management program — scanning, prioritization, remediation tracking, and reporting",
      "Conduct regular security audits and risk assessments; identify critical vulnerabilities and drive remediation",
      "Develop and maintain enterprise security policies aligned with NIST, PCI DSS, and HIPAA",
      "Lead incident response for priority events — triage, containment, root-cause analysis, and post-incident reporting",
      "Collaborate with infrastructure, application, and compliance teams to integrate security into new projects",
      "Mentor junior analysts and staff on security tools, processes, and best practices",
    ],
  },
  {
    title: "Help Desk Technician",
    company: "K-VA-T Food Stores Inc.",
    location: "Abingdon, VA",
    period: "Dec 2015 – Jul 2019",
    bullets: [
      "Provided Tier 1/2 IT support to 150+ retail locations with first-contact resolution >90%",
      "Managed ticket queue, escalations, and weekly timecard review for all store locations",
      "Created workflows to automate repetitive tasks and improve team efficiency",
      "Served as Help Desk escalation point for complex hardware, network, and application issues",
    ],
  },
];

const SKILL_GROUPS = [
  {
    label: "Security Tools",
    items: ["SentinelOne EDR/XDR", "Rapid7 InsightVM", "Elastic SIEM", "QRadar SIEM", "MITRE ATT&CK", "CIS Controls"],
  },
  {
    label: "Compliance & Frameworks",
    items: ["PCI DSS", "HIPAA", "NIST CSF", "Vulnerability Management", "Incident Response", "Risk Analysis"],
  },
  {
    label: "Infrastructure",
    items: ["Active Directory", "Microsoft Azure", "Windows Server", "PowerShell", "VMware", "TCP/IP · DNS · LAN/WAN", "LDAP", "ServiceNow", "SharePoint"],
  },
];

const CERTS = [
  { name: "CISSP", issuer: "(ISC)²", note: "Certified Information Systems Security Professional" },
  { name: "SSCP", issuer: "(ISC)²", note: "Systems Security Certified Practitioner" },
  { name: "Security+", issuer: "CompTIA", note: "" },
  { name: "CySA+", issuer: "CompTIA", note: "Cybersecurity Analyst" },
  { name: "PenTest+", issuer: "CompTIA", note: "" },
  { name: "Network+", issuer: "CompTIA", note: "" },
  { name: "Project+", issuer: "CompTIA", note: "" },
  { name: "A+", issuer: "CompTIA", note: "" },
  { name: "ITIL Foundation", issuer: "AXELOS", note: "IT Service Management" },
  { name: "X-Force IR", issuer: "IBM", note: "Security Incident First Responder" },
  { name: "AZ-900", issuer: "Microsoft", note: "Azure Fundamentals" },
  { name: "SC-900", issuer: "Microsoft", note: "Security, Compliance & Identity Fundamentals" },
];

// ─── Nav ──────────────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      padding: "0 clamp(1.5rem, 5vw, 4rem)",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      height: "60px",
      background: scrolled ? "rgba(7,11,14,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--accent)", letterSpacing: "0.05em" }}>
        tl<span style={{ color: "var(--muted)" }}>@sec</span>
      </span>
      {/* Desktop links */}
      <div style={{ display: "flex", gap: "2rem" }} className="desktop-nav">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} style={{
            fontFamily: "var(--font-mono)", fontSize: "0.78rem",
            color: "var(--text-dim)", letterSpacing: "0.08em",
            transition: "color 0.2s",
          }}
          onMouseEnter={e => (e.currentTarget.style.color = "var(--accent)")}
          onMouseLeave={e => (e.currentTarget.style.color = "var(--text-dim)")}
          >
            {l.label}
          </a>
        ))}
      </div>
      {/* Mobile hamburger */}
      <button
        aria-label="Toggle menu"
        onClick={() => setOpen(!open)}
        style={{
          display: "none", background: "none", border: "none",
          color: "var(--text-dim)", cursor: "pointer", padding: "4px",
          fontFamily: "var(--font-mono)", fontSize: "1.1rem",
        }}
        className="mobile-menu-btn"
      >
        {open ? "✕" : "☰"}
      </button>
      {open && (
        <div style={{
          position: "fixed", top: "60px", left: 0, right: 0,
          background: "var(--bg-2)", borderBottom: "1px solid var(--border)",
          padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.25rem",
        }}>
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "var(--text-dim)" }}>
              {l.label}
            </a>
          ))}
        </div>
      )}
      <style>{`
        @media (max-width: 640px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [cursor, setCursor] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setCursor(c => !c), 530);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      justifyContent: "center", padding: "80px clamp(1.5rem, 5vw, 4rem) 4rem",
      position: "relative", overflow: "hidden",
    }}>
      {/* Background grid */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
        backgroundSize: "60px 60px",
        opacity: 0.25,
        maskImage: "radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)",
      }} />
      {/* Accent glow */}
      <div style={{
        position: "absolute", bottom: "10%", right: "5%", width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(61,214,140,0.06) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <div style={{ position: "relative", zIndex: 1, maxWidth: "900px" }}>
        <p className="fade-up delay-1" style={{
          fontFamily: "var(--font-mono)", fontSize: "0.8rem", color: "var(--accent)",
          letterSpacing: "0.15em", marginBottom: "1.25rem", textTransform: "uppercase",
        }}>
          Security Analyst · CISSP
        </p>

        <h1 className="fade-up delay-2" style={{
          fontFamily: "var(--font-mono)", fontWeight: 500,
          fontSize: "clamp(2.8rem, 8vw, 6rem)",
          lineHeight: 1.05, color: "var(--text-hi)", letterSpacing: "-0.02em",
          marginBottom: "0.5rem",
        }}>
          Travis<br />
          <span style={{ color: "var(--accent)" }}>Ling</span>
          <span style={{ opacity: cursor ? 1 : 0, color: "var(--accent)", transition: "opacity 0.1s" }}>_</span>
        </h1>

        <p className="fade-up delay-3" style={{
          maxWidth: "560px", fontSize: "1rem", color: "var(--text-dim)",
          lineHeight: 1.75, marginTop: "1.75rem", fontWeight: 300,
        }}>
          CISSP-certified Security Analyst with 6+ years protecting a 150+ store retail enterprise.
          Specializing in EDR/XDR, vulnerability management, and incident response.
        </p>

        <div className="fade-up delay-4" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2.5rem" }}>
          <a href="#contact" style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            padding: "0.65rem 1.5rem",
            background: "var(--accent)", color: "#070b0e",
            fontFamily: "var(--font-mono)", fontSize: "0.8rem", fontWeight: 600,
            letterSpacing: "0.08em", borderRadius: "2px",
            transition: "opacity 0.2s, transform 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.opacity = "0.85"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={e => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.transform = "none"; }}
          >
            get in touch
          </a>
          <a href="#experience" style={{
            display: "inline-flex", alignItems: "center", gap: "0.5rem",
            padding: "0.65rem 1.5rem",
            border: "1px solid var(--border)", color: "var(--text-dim)",
            fontFamily: "var(--font-mono)", fontSize: "0.8rem",
            letterSpacing: "0.08em", borderRadius: "2px",
            transition: "border-color 0.2s, color 0.2s",
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.color = "var(--accent)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = "var(--text-dim)"; }}
          >
            view experience
          </a>
        </div>

        <div className="fade-up delay-5" style={{
          display: "flex", gap: "2rem", marginTop: "3rem",
          flexWrap: "wrap",
        }}>
          {[
            { val: "6+", label: "years experience" },
            { val: "150+", label: "locations secured" },
            { val: "12", label: "certifications" },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "1.6rem", color: "var(--text-hi)", fontWeight: 500 }}>{s.val}</div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-dim)", letterSpacing: "0.05em", marginTop: "0.1rem" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)",
        display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem",
        color: "var(--muted)", fontFamily: "var(--font-mono)", fontSize: "0.65rem",
        letterSpacing: "0.15em", animation: "fadeUp 1s 1s ease forwards", opacity: 0,
      }}>
        scroll
        <div style={{
          width: "1px", height: "40px", background: "linear-gradient(to bottom, var(--muted), transparent)",
        }} />
      </div>
    </section>
  );
}

// ─── Section wrapper ───────────────────────────────────────────────────────────

function Section({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{
      padding: "6rem clamp(1.5rem, 5vw, 4rem)",
      maxWidth: "1000px", margin: "0 auto",
    }}>
      <div style={{
        display: "flex", alignItems: "center", gap: "1rem", marginBottom: "3rem",
      }}>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--accent)", letterSpacing: "0.15em" }}>
          §
        </span>
        <h2 style={{
          fontFamily: "var(--font-mono)", fontSize: "0.85rem",
          color: "var(--text-hi)", letterSpacing: "0.12em", textTransform: "uppercase",
        }}>
          {label}
        </h2>
        <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
      </div>
      {children}
    </section>
  );
}

// ─── About ─────────────────────────────────────────────────────────────────────

function About() {
  return (
    <Section id="about" label="About">
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
        {/* Left column: photo + bio */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
          {/* Headshot */}
          <div style={{ position: "relative", width: "fit-content" }}>
            <div style={{
              width: "180px", height: "180px", borderRadius: "4px",
              overflow: "hidden", border: "1px solid var(--border)",
              position: "relative", zIndex: 1,
            }}>
              <img
                src="/headshot.jpg"
                alt="Travis Ling"
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }}
              />
            </div>
            {/* Accent offset border */}
            <div style={{
              position: "absolute", top: "8px", left: "8px",
              width: "180px", height: "180px", borderRadius: "4px",
              border: "1px solid var(--accent-dim)", zIndex: 0,
            }} />
          </div>

          <p style={{ color: "var(--text)", lineHeight: 1.85, fontSize: "0.97rem" }}>
            I'm a CISSP-certified Security Analyst based in Kingsport, TN, with over six years of hands-on
            experience defending a large retail enterprise. I serve as the primary administrator for
            SentinelOne EDR/XDR and own the Rapid7 InsightVM vulnerability management program from scanning
            through remediation tracking.
          </p>
          <p style={{ color: "var(--text)", lineHeight: 1.85, fontSize: "0.97rem" }}>
            My work spans incident response, security audits, compliance alignment (PCI DSS, HIPAA, NIST CSF),
            and mentoring junior analysts. I thrive at the intersection of strategy and execution — building
            the policies and then making sure they hold up in production.
          </p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{
            background: "var(--bg-2)", border: "1px solid var(--border)",
            borderRadius: "4px", padding: "1.5rem",
          }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>EDUCATION</p>
            <p style={{ color: "var(--text-hi)", fontSize: "0.92rem", fontWeight: 500 }}>B.S. Cyber Security & Information Assurance</p>
            <p style={{ color: "var(--text-dim)", fontSize: "0.82rem", marginTop: "0.25rem" }}>Western Governors University</p>
          </div>
          <div style={{
            background: "var(--bg-2)", border: "1px solid var(--border)",
            borderRadius: "4px", padding: "1.5rem",
          }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>LOCATION</p>
            <p style={{ color: "var(--text-hi)", fontSize: "0.92rem" }}>Kingsport, TN</p>
          </div>
          <div style={{
            background: "var(--bg-2)", border: "1px solid var(--border)",
            borderRadius: "4px", padding: "1.5rem",
          }}>
            <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-dim)", letterSpacing: "0.1em", marginBottom: "0.75rem" }}>FOCUS AREAS</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {["EDR/XDR", "Vulnerability Mgmt", "Incident Response", "PCI DSS", "NIST CSF"].map(t => (
                <span key={t} style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.7rem",
                  padding: "0.25rem 0.6rem", borderRadius: "2px",
                  background: "var(--accent-glow)", color: "var(--accent)",
                  border: "1px solid var(--accent-dim)",
                }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          #about > div > div:first-child ~ div { display: none; }
          #about > div { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </Section>
  );
}

// ─── Experience ────────────────────────────────────────────────────────────────

function Experience() {
  const [active, setActive] = useState(0);
  const job = EXPERIENCE[active];

  return (
    <Section id="experience" label="Experience">
      <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: "0" }}>
        {/* Tab list */}
        <div style={{ borderRight: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
          {EXPERIENCE.map((e, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              style={{
                textAlign: "left", padding: "0.9rem 1.25rem",
                background: active === i ? "var(--bg-2)" : "transparent",
                border: "none",
                borderLeft: `2px solid ${active === i ? "var(--accent)" : "transparent"}`,
                borderRight: active === i ? "1px solid var(--bg-2)" : "1px solid transparent",
                marginRight: active === i ? "-1px" : "0",
                cursor: "pointer", transition: "all 0.2s",
              }}
            >
              <div style={{
                fontFamily: "var(--font-mono)", fontSize: "0.72rem", fontWeight: 500,
                color: active === i ? "var(--accent)" : "var(--text-dim)",
                letterSpacing: "0.04em",
              }}>
                {e.company.split(" ").slice(0, 2).join(" ")}
              </div>
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ padding: "0.5rem 0 0.5rem 2rem" }}>
          <h3 style={{
            fontFamily: "var(--font-mono)", fontSize: "1.05rem",
            color: "var(--text-hi)", fontWeight: 500, marginBottom: "0.25rem",
          }}>
            {job.title}
          </h3>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--accent)",
            marginBottom: "0.2rem",
          }}>
            {job.company}
          </p>
          <p style={{
            fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-dim)",
            marginBottom: "1.75rem",
          }}>
            {job.period} · {job.location}
          </p>

          <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {job.bullets.map((b, i) => (
              <li key={i} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <span style={{ color: "var(--accent)", fontSize: "0.7rem", marginTop: "0.35rem", flexShrink: 0 }}>▹</span>
                <span style={{ fontSize: "0.9rem", color: "var(--text)", lineHeight: 1.65 }}>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          #experience > div > div:first-child { 
            flex-direction: row !important; 
            border-right: none !important;
            border-bottom: 1px solid var(--border);
          }
          #experience > div { grid-template-columns: 1fr !important; }
          #experience > div > div:last-child { padding: 1.5rem 0 0 0 !important; }
        }
      `}</style>
    </Section>
  );
}

// ─── Skills ────────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <Section id="skills" label="Technical Skills">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5rem" }}>
        {SKILL_GROUPS.map((g) => (
          <div key={g.label} style={{
            background: "var(--bg-2)", border: "1px solid var(--border)",
            borderRadius: "4px", padding: "1.5rem",
            transition: "border-color 0.2s",
          }}
          onMouseEnter={e => e.currentTarget.style.borderColor = "var(--muted)"}
          onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}
          >
            <p style={{
              fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--accent)",
              letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1rem",
            }}>
              {g.label}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
              {g.items.map((item) => (
                <span key={item} style={{
                  fontFamily: "var(--font-mono)", fontSize: "0.72rem",
                  padding: "0.3rem 0.65rem",
                  background: "var(--bg-3)", color: "var(--text)",
                  border: "1px solid var(--border)", borderRadius: "2px",
                }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Certifications ────────────────────────────────────────────────────────────

function Certifications() {
  return (
    <Section id="certifications" label="Certifications">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" }}>
        {CERTS.map((c) => (
          <div key={c.name} style={{
            background: "var(--bg-2)", border: "1px solid var(--border)",
            borderRadius: "4px", padding: "1.1rem 1.25rem",
            display: "flex", flexDirection: "column", gap: "0.3rem",
            transition: "border-color 0.2s, background 0.2s",
            cursor: "default",
          }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = "var(--accent-dim)";
            e.currentTarget.style.background = "rgba(61,214,140,0.04)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.background = "var(--bg-2)";
          }}
          >
            <span style={{
              fontFamily: "var(--font-mono)", fontSize: "0.88rem",
              color: "var(--text-hi)", fontWeight: 500,
            }}>
              {c.name}
            </span>
            <span style={{ fontSize: "0.75rem", color: "var(--accent)", fontFamily: "var(--font-mono)" }}>
              {c.issuer}
            </span>
            {c.note && (
              <span style={{ fontSize: "0.72rem", color: "var(--text-dim)", marginTop: "0.1rem" }}>
                {c.note}
              </span>
            )}
          </div>
        ))}
      </div>
    </Section>
  );
}

// ─── Contact ───────────────────────────────────────────────────────────────────

function Contact() {
  const links = [
    { label: "email", value: "travisling@outlook.com", href: "mailto:travisling@outlook.com" },
    { label: "linkedin", value: "linkedin.com/in/travis", href: "https://linkedin.com/in/travis" },
    { label: "credly", value: "credly.com/users/travis-ling", href: "https://credly.com/users/travis-ling" },
  ];

  return (
    <Section id="contact" label="Contact">
      <div style={{ maxWidth: "560px" }}>
        <p style={{ color: "var(--text-dim)", fontSize: "0.95rem", lineHeight: 1.75, marginBottom: "2.5rem" }}>
          Interested in collaborating, discussing security challenges, or just want to connect?
          Reach out through any of the channels below.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={{
              display: "flex", alignItems: "center", gap: "1.25rem",
              padding: "1rem 1.25rem",
              background: "var(--bg-2)", border: "1px solid var(--border)",
              borderRadius: "4px", color: "inherit",
              transition: "border-color 0.2s, transform 0.2s",
            }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "var(--accent)";
              e.currentTarget.style.transform = "translateX(4px)";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "var(--border)";
              e.currentTarget.style.transform = "none";
            }}
            >
              <span style={{
                fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "var(--accent)",
                letterSpacing: "0.1em", width: "60px", flexShrink: 0,
              }}>
                {l.label}
              </span>
              <span style={{ fontSize: "0.88rem", color: "var(--text)" }}>{l.value}</span>
              <span style={{ marginLeft: "auto", color: "var(--muted)", fontSize: "0.8rem" }}>↗</span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{
      padding: "2rem clamp(1.5rem, 5vw, 4rem)",
      borderTop: "1px solid var(--border)",
      display: "flex", justifyContent: "space-between", alignItems: "center",
      flexWrap: "wrap", gap: "1rem",
    }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--muted)" }}>
        Travis Ling © {new Date().getFullYear()}
      </span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--muted)" }}>
        Deployed on Cloudflare Workers
      </span>
    </footer>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div style={{ minHeight: "100vh" }}>
      <Nav />
      <main>
        <Hero />
        <div style={{ borderTop: "1px solid var(--border)" }}>
          <About />
          <div style={{ borderTop: "1px solid var(--border)", background: "var(--bg-2)" }}>
            <Experience />
          </div>
          <div style={{ borderTop: "1px solid var(--border)" }}>
            <Skills />
          </div>
          <div style={{ borderTop: "1px solid var(--border)", background: "var(--bg-2)" }}>
            <Certifications />
          </div>
          <div style={{ borderTop: "1px solid var(--border)" }}>
            <Contact />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
