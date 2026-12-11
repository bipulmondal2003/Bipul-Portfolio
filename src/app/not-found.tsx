import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="container-x grid min-h-screen place-items-center text-center">
      <div>
        <h1 className="display-name text-7xl sm:text-9xl">404</h1>
        <p className="mt-6 text-lg text-muted">This page doesn&apos;t exist. The route you wanted is back on the home page.</p>
        <Link href="/" className="btn-primary mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
