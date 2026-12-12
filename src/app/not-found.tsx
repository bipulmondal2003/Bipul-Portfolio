import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { FloatingShapes } from "@/components/FloatingShapes";
import { ParticleField } from "@/components/ParticleField";

export default function NotFound() {
  return (
    <main id="main" className="relative grid min-h-screen place-items-center overflow-hidden px-5 text-center">
      <ParticleField />
      <FloatingShapes />
      <div className="relative z-10">
        <h1 className="display-name bg-gradient-to-br from-glow via-path to-pin bg-clip-text text-[clamp(7rem,28vw,16rem)] text-transparent">
          404
        </h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-muted">
          This page doesn&apos;t exist, but the route back to the home page does.
        </p>
        <Link href="/" className="btn-primary mt-8">
          <ArrowLeft size={16} aria-hidden /> Back to the home page
        </Link>
      </div>
    </main>
  );
}
