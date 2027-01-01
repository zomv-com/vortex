import Image from "next/image";

type GameCardProps = {
  shortName: string;
  fullName: string;
  file: string;
};

export default function GameCard({ shortName, fullName, file }: GameCardProps) {
  return (
    <div aria-label={fullName} className="block min-w-0 rounded-2xl">
      <article className="group flex h-full min-w-0 flex-col items-center gap-2 overflow-hidden rounded-2xl border border-border/70 bg-card/70 shadow-sm vortex-glass-card transition-colors [content-visibility:auto] [contain-intrinsic-size:auto_180px] sm:[contain-intrinsic-size:auto_200px] xl:[contain-intrinsic-size:auto_230px]">
        <div className="relative aspect-[1.08/1] w-full shrink-0 overflow-hidden rounded-2xl bg-muted/40 shadow-sm">
          <Image
            src={`/images/marketplace/games/${file}`}
            alt={fullName}
            fill
            sizes="(max-width: 640px) 30vw, (max-width: 1024px) 22vw, 16vw"
            loading="lazy"
            className="object-cover object-center"
          />
          <div aria-hidden="true" className="vortex-glass-image-bottom-edge" />
        </div>
        <span className="mb-3 w-full truncate px-2 text-center text-xs font-bold leading-5">
          {shortName}
        </span>
      </article>
    </div>
  );
}
