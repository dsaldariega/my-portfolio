import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "2rem",
        background: "#101010",
        color: "#f5f5f5",
        textAlign: "center",
      }}
    >
      <div>
        <p style={{ color: "#d93650", fontWeight: 700, letterSpacing: "0.16em" }}>
          404 · PAGE NOT FOUND
        </p>
        <h1 style={{ fontSize: "clamp(2rem, 6vw, 4rem)", margin: "0.5rem 0" }}>
          This page doesn&apos;t exist.
        </h1>
        <p style={{ color: "#b7b7b7", marginBottom: "1.5rem" }}>
          The page may have moved, or the address may be incorrect.
        </p>
        <Link
          href="/"
          style={{
            display: "inline-block",
            padding: "0.8rem 1.2rem",
            borderRadius: "999px",
            background: "#d93650",
            color: "#fff",
            textDecoration: "none",
            fontWeight: 700,
          }}
        >
          Back to homepage
        </Link>
      </div>
    </main>
  );
}
