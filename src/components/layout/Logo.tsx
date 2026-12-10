import { site } from "@/content/site";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const color = tone === "light" ? "text-white" : "text-navy-950";
  const lead = site.brand.endsWith("Pro")
    ? site.brand.slice(0, -3)
    : site.brand;
  const accent = site.brand.endsWith("Pro") ? "Pro" : "";

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-2.5 ${color}`}>
      <img
        src="/brand/emblem.png"
        alt=""
        width={640}
        height={414}
        className="h-8 w-auto shrink-0 sm:h-10"
      />
      <span className="flex shrink-0 flex-col">
        <span className="font-display text-[1.05rem] font-bold leading-none tracking-[-0.04em] whitespace-nowrap sm:text-[1.4rem]">
          {lead}
          <span className="text-lime">{accent}</span>
          <sup className="ml-px align-super text-[0.42em] font-semibold leading-none">
            ®
          </sup>
        </span>
        <span className="mt-1 text-[0.6rem] font-medium leading-none tracking-[-0.01em] whitespace-nowrap sm:text-[0.75rem]">
          Gebäudereinigung &amp; Service
        </span>
      </span>
    </span>
  );
}
