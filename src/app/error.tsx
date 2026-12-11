"use client";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="container-x grid min-h-screen place-items-center text-center">
      <div>
        <h1 className="heading text-4xl sm:text-5xl">Something went wrong</h1>
        <p className="mt-4 text-muted">The page failed to load. Try again, or reload the browser tab.</p>
        <button type="button" onClick={reset} className="btn-primary mt-8">
          Try again
        </button>
      </div>
    </main>
  );
}
