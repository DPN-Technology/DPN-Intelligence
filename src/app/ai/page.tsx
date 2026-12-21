import Link from "next/link";

export default function AstraPage() {
  return (
    <main style={{ minHeight: "100vh", padding: "48px 7vw", background: "#07080b", color: "#f5f5f7" }}>
      <Link href="/" style={{ color: "#ff4053", textDecoration: "none", letterSpacing: 1 }}>← DPN INTELLIGENCE</Link>
      <p style={{ color: "#c45cff", marginTop: 42, fontSize: 12, letterSpacing: 3 }}>DPN AI ASSISTANT</p>
      <h1 style={{ fontSize: "clamp(32px,5vw,54px)", margin: "12px 0" }}>ASTRA</h1>
      <section style={{ maxWidth: 760, border: "1px solid #713b91", borderRadius: 14, padding: 24, background: "#0d0a12", marginTop: 30 }}>
        <h2 style={{ fontSize: 18, marginTop: 0 }}>ASTRA is not connected yet</h2>
        <p style={{ color: "#c3bacb", lineHeight: 1.7, fontSize: 14 }}>
          This is the assistant entry point. Model routing, conversation storage, and DPN access controls will be integrated in a later milestone.
        </p>
      </section>
    </main>
  );
}
