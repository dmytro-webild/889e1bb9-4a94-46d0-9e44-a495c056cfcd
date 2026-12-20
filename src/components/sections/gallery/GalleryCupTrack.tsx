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
    imageSrc: "https://images.pexels.com/photos/1307698/pexels-photo-1307698.jpeg?auto=compress&cs=tinysrgb&w=1800",
    imageAlt: "Barista preparing espresso at coffee shop bar"
  },
  {
    title: "Window Seating",
    imageSrc: "https://images.pexels.com/photos/4349775/pexels-photo-4349775.jpeg?auto=compress&cs=tinysrgb&w=900",
    imageAlt: "Cozy coffee shop window seating with natural light"
  },
  {
    title: "Pour Over Bar",
    imageSrc: "photo://barista pouring water for pour over drip coffee in modern cafe",
    imageAlt: "Barista pouring water for pour over drip coffee"
  },
  {
    title: "Fresh Pastries",
    imageSrc: "photo://freshly baked croissants and pastries in coffee shop glass display",
    imageAlt: "Freshly baked croissants and pastries in coffee shop glass display"
  },
  {
    title: "Roasting Room",
    imageSrc: "photo://artisan coffee beans roaster machine in coffee shop",
    imageAlt: "Artisan coffee beans roaster machine in coffee shop"
  },
  {
    title: "Community Table",
    imageSrc: "photo://wooden communal table in cozy artisan coffee shop interior",
    imageAlt: "Wooden communal table in cozy artisan coffee shop interior"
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
