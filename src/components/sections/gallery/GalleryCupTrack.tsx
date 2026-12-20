import JoesHeader from "@/components/kit/JoesHeader";
import LiquidGlassCarousel, { type LiquidGlassItem } from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type GalleryItem = {
  title?: string;
  imageSrc?: string;
  image?: string;
  imageAlt?: string;
  alt?: string;
  subtitle?: string;
  href?: string;
};

export type GalleryCupTrackProps = {
  tag?: string;
  title?: string;
  description?: string;
  items?: GalleryItem[];
  ariaLabel?: string;
  className?: string;
  lensColor?: string;
};

const DEFAULT_ITEMS: GalleryItem[] = [
  {
    title: "Espresso Bar",
    imageSrc: "https://img.b2bpic.net/free-photo/brown-bean-coffee-beans-black_1303-1918.jpg",
    imageAlt: "brown bean coffee beans black"
  },
  {
    title: "Window Seating",
    imageSrc: "https://img.b2bpic.net/free-photo/round-base-clear-drinking-glasses-brown-wooden-table-round-black-white-pendant-lamp_410324-63.jpg",
    imageAlt: "Round base clear drinking glasses on brown wooden table and round black and white pendant lamp"
  },
  {
    title: "Pour Over Bar",
    imageSrc: "https://img.b2bpic.net/free-photo/background-brown-bean-roasted-beans_1303-1923.jpg",
    imageAlt: "background brown bean roasted beans"
  },
  {
    title: "Fresh Pastries",
    imageSrc: "https://img.b2bpic.net/free-photo/croissants-tray_23-2147985149.jpg",
    imageAlt: "Croissants tray"
  },
  {
    title: "Roasting Room",
    imageSrc: "https://img.b2bpic.net/free-photo/close-up-coffee-grinder-beans_329181-20898.jpg",
    imageAlt: "Close up of coffee grinder and beans"
  },
  {
    title: "Community Table",
    imageSrc: "https://img.b2bpic.net/free-photo/table-set-dinning-table_1339-6420.jpg",
    imageAlt: "table set on dinning table"
  }
];

const GalleryCupTrack = ({
  tag = "Around the shop",
  title = "A few corners of the shop",
  description,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
  lensColor = "#2f4a2a"
}: GalleryCupTrackProps) => {
  const formattedItems: LiquidGlassItem[] = items.map((item) => ({
    image: item.imageSrc || item.image || "",
    title: item.title || "",
    subtitle: item.subtitle,
    alt: item.imageAlt || item.alt || item.title || "",
    href: item.href
  }));

  return (
    <section data-scene aria-label={ariaLabel ?? title} className={cn("relative py-16 md:py-24 text-foreground", className)}>
      <div className="w-[var(--container)] mx-auto flex flex-col gap-8 md:gap-10">
        <JoesHeader tag={tag} title={title} description={description} />
        <div className="relative h-[60svh] min-h-[460px] max-h-[720px] w-full overflow-hidden rounded-[var(--radius-card)] card p-2 md:p-3 shadow-xl">
          <LiquidGlassCarousel items={formattedItems} lensColor={lensColor} />
        </div>
      </div>
    </section>
  );
};

export default GalleryCupTrack;
