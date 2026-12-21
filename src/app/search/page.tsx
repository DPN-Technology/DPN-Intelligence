import Link from "next/link";

type SearchPageProps = {
  searchParams: Promise<{ q?: string; mode?: string }>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const { q = "", mode = "Universal" } = await searchParams;

  return (
    <main style={{ minHeight: "100vh", padding: "48px 7vw", background: "#07080b", color: "#f5f5f7" }}>
      <Link href="/" style={{ color: "#ff4053", textDecoration: "none", letterSpacing: 1 }}>← DPN INTELLIGENCE</Link>
      <p style={{ color: "#9fa1aa", marginTop: 42, fontSize: 12, letterSpacing: 3 }}>{mode.toUpperCase()} SEARCH</p>
      <h1 style={{ fontSize: "clamp(28px,5vw,48px)", margin: "12px 0" }}>{q || "Search"}</h1>
      <section style={{ maxWidth: 760, border: "1px solid #49202a", borderRadius: 14, padding: 24, background: "#0d0e13", marginTop: 30 }}>
        <h2 style={{ fontSize: 18, marginTop: 0 }}>Search services are being connected</h2>
        <p style={{ color: "#b6b8c1", lineHeight: 1.7, fontSize: 14 }}>
          The DPN Intelligence interface is in its foundation milestone. Public web providers and the proprietary DPN index are not connected yet, so no results are being fabricated.
        </p>
      </section>
    </main>
  );
}
