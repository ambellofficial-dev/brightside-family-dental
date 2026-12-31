import { Avatar } from "@/components/ui/avatar";
import { team } from "@/lib/team";

/** Decorative stand-ins until the clinic supplies real photos. */
export function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 600 355"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 size-full"
      aria-hidden="true"
    >
      <circle cx="455" cy="105" r="190" fill="#fff" opacity=".28" />
      <circle cx="455" cy="105" r="128" fill="#fff" opacity=".35" />
      <path
        transform="translate(361 13) scale(5.9)"
        d="M11.600 8.500c-2.200 0-3.600 1.800-3.600 4.200 0 1.700.6 2.700 1 4.200.5 1.800.6 6.600 2.500 6.600 2 0 1.500-5 4.500-5s2.500 5 4.500 5c1.900 0 2-4.800 2.500-6.600.4-1.500 1-2.500 1-4.200 0-2.400-1.400-4.200-3.600-4.200-1.700 0-2.700 1-4.400 1s-2.700-1-4.400-1Z"
        fill="#fff"
        stroke="#0f7f7d"
        strokeWidth=".55"
        strokeLinejoin="round"
      />
      <g fill="#0f7f7d">
        <path d="M335 52l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" />
        <path d="M557 152l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" opacity=".6" />
        <path d="M548 38l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" opacity=".4" />
      </g>
    </svg>
  );
}

export function TeamIllustration() {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[325/170] items-center justify-center rounded-panel bg-mint-deep"
    >
      {team.map(({ initials }) => (
        <Avatar
          key={initials}
          initials={initials}
          className="-mx-2 size-[24%] max-w-32 aspect-square h-auto border-4 border-mint-deep bg-white text-xl sm:text-3xl"
        />
      ))}
    </div>
  );
}

export function MapIllustration({ label }: { label: string }) {
  return (
    <div className="relative aspect-[320/144] overflow-hidden rounded-panel bg-mint-deep">
      <svg
        viewBox="0 0 640 288"
        preserveAspectRatio="xMidYMid slice"
        className="size-full"
        role="img"
        aria-label={label}
      >
        <path d="M-10 236c120-52 190 26 330-8s210-70 330-30v100H-10z" fill="#a9d8d6" />
        <rect x="392" y="28" width="132" height="76" rx="14" fill="#b7dfcf" />
        <g stroke="#fff" fill="none" strokeLinecap="round">
          <path d="M-10 128h660M190-10v310M360-10v310" strokeWidth="13" />
          <path d="M-10 52h370M90-10v138M270 128v170M560-10v310M360 180h290" strokeWidth="6" />
        </g>
        <path
          d="M320 62c-24 0-42 18-42 41 0 30 42 66 42 66s42-36 42-66c0-23-18-41-42-41z"
          fill="#0f7f7d"
        />
        <circle cx="320" cy="103" r="15" fill="#fff" />
      </svg>
    </div>
  );
}
