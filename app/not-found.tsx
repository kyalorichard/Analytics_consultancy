import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <div className="not-found-card">
        <span className="not-found-code">404 / PAGE NOT FOUND</span>
        <h1>This page is outside the map.</h1>
        <p>The page may have moved, the address may be incorrect, or the link may be outdated.</p>
        <Link className="button button-primary" href="/">Return to the homepage</Link>
      </div>
    </main>
  );
}
