import Link from "next/link";
import { ArrowLeft, Car } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-center text-zinc-100">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-zinc-300">
        <Car className="h-5 w-5" strokeWidth={1.5} />
      </div>
      <h1 className="mt-5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
        Studio not found
      </h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-zinc-400">
        We could not find a car wash demo matching that URL. Return to the
        default studio page below.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex h-10 items-center gap-2 rounded-lg bg-zinc-100 px-5 text-sm font-medium text-zinc-950 transition-opacity duration-150 hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        <span>Go to default studio</span>
      </Link>
    </main>
  );
}
