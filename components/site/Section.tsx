import { PropsWithChildren } from "react";

export default function Section({
  title,
  eyebrow,
  subtitle,
  children,
}: PropsWithChildren<{
  title: string;
  eyebrow?: string;
  subtitle?: string;
}>) {
  return (
    <section className="py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          {eyebrow ? (
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-white/70">
              {eyebrow}
            </div>
          ) : null}

          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>

          {subtitle ? (
            <p className="mt-3 text-sm text-white/70 sm:text-base">{subtitle}</p>
          ) : null}
        </div>

        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}