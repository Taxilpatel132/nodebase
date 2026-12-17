import { ArrowRight, Sparkles } from "lucide-react";

export default function HelloTestPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f7f5ef] px-6 py-12 text-[#1f1f1f]">
      <div className="absolute left-[12%] top-[18%] h-40 w-40 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="absolute bottom-[12%] right-[10%] h-52 w-52 rounded-full bg-sky-200/40 blur-3xl" />

      <section className="relative w-full max-w-lg rounded-[28px] border border-black/8 bg-white/80 p-3 shadow-[0_24px_80px_rgba(45,38,30,0.12)] backdrop-blur">
        <div className="rounded-[21px] border border-black/6 bg-white px-7 py-8 sm:px-9 sm:py-10">
          <div className="mb-8 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex size-9 items-center justify-center rounded-full bg-[#1f1f1f] text-white">
                <Sparkles className="size-4" fill="currentColor" />
              </div>
              <span className="font-semibold tracking-tight">aiaiaiaiaia</span>
            </div>
            <span className="rounded-full border border-black/8 px-3 py-1 text-xs font-medium text-black/50">
              hello
            
            </span>
          </div>

          <p className="mb-3 text-sm font-medium text-orange-600">Welcome to your workspace</p>
          <h1 className="max-w-sm text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl">
            Make work feel effortless.
          </h1>
          <p className="mt-5 max-w-sm text-base leading-7 text-black/55">
            Build, connect, and automate your workflows from one calm, simple place.
          </p>

          <a
            href="/"
            className="mt-8 flex w-full items-center justify-between rounded-2xl bg-[#1f1f1f] px-5 py-4 text-sm font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5"
          >
            Open your workspace
            <ArrowRight className="size-4" />
          </a>
        </div>
      </section>
    </main>
  );
}