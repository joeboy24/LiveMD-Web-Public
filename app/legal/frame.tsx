import type { ReactNode } from "react";

export function LegalFrame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="fixed inset-0 overflow-y-auto bg-background text-ink">
      <header className="sticky top-0 z-10 border-b border-surface-elevated bg-background/95 backdrop-blur">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-4">
          <p className="text-[15px] font-semibold tracking-wide text-primary">Live MD</p>
          <p className="text-[13px] text-muted">{title}</p>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-5 py-8">
        <h1 className="text-[32px] font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-[14px] text-muted">Updated November 28, 2026</p>
        <div className="mt-8 grid gap-8">{children}</div>
        <p className="mt-12 text-[14px] text-muted">
          <a className="underline decoration-muted/40 underline-offset-2 hover:text-ink" href="/privacy">
            Privacy Policy
          </a>
          <span aria-hidden> · </span>
          <a className="underline decoration-muted/40 underline-offset-2 hover:text-ink" href="/terms">
            Terms & Conditions
          </a>
          <span aria-hidden> · </span>
          <a className="underline decoration-muted/40 underline-offset-2 hover:text-ink" href="https://livemdstage.com">
            livemdstage.com
          </a>
        </p>
      </main>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-[20px] font-semibold">{title}</h2>
      <div className="mt-2 grid gap-3 text-[15px] leading-6 text-muted">{children}</div>
    </section>
  );
}
