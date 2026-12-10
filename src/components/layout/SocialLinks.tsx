import { socialLinks } from "@/content/site";

const iconClass = "size-5";

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={iconClass}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass} fill="currentColor">
      <path d="M14.2 3.2c.35 2.15 1.7 3.75 3.8 4.15v2.35a6.7 6.7 0 0 1-3.8-1.2v6.15c0 3.05-2.45 5.35-5.45 5.35A5.4 5.4 0 0 1 3.3 14.6c0-2.95 2.35-5.15 5.25-5.3v2.45a2.95 2.95 0 0 0-2.55 2.85 2.7 2.7 0 0 0 2.7 2.7 2.72 2.72 0 0 0 2.75-2.7V3.2h2.75Z" />
    </svg>
  );
}

const icons = {
  instagram: InstagramIcon,
  tiktok: TikTokIcon,
} as const;

export function SocialLinks() {
  return (
    <ul className="mt-4 flex gap-3">
      {socialLinks.map((item) => {
        const Icon = icons[item.id];
        return (
          <li key={item.id}>
            <a
              href={item.href}
              aria-label={item.label}
              title={item.label}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex size-11 items-center justify-center rounded-lg bg-lime text-navy-950 shadow-[0_1px_0_rgba(16,30,48,0.06)] transition-[background-color,transform,box-shadow] duration-200 ease-out hover:-translate-y-px hover:bg-lime-700 hover:shadow-[0_10px_22px_-14px_rgba(166,229,43,0.85)] active:translate-y-0 active:scale-[0.98]"
            >
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
