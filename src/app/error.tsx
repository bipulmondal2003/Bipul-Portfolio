"use client";

import { RotateCcw } from "lucide-react";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main id="main" className="relative grid min-h-screen place-items-center px-5 text-center">
      <div>
        <h1 className="heading text-4xl sm:text-6xl">Something went wrong</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">The page failed to load. Try again, or reload the browser tab.</p>
        <button type="button" onClick={reset} className="btn-primary mt-8">
          <RotateCcw size={16} aria-hidden /> Try again
        </button>
      </div>
    </main>
  );
}
