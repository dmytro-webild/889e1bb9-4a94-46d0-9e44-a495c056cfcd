import ScreenWellHero from "@/components/showcase/ScreenWellHero";

type FloatingCard = {
  name: string;
} & ({ imageSrc: string; videoSrc?: never } | { videoSrc: string; imageSrc?: never });

type HeroBillboardBrandFloatingCardsProps = {
  brand: string;
  description: string;
  primaryButton: { text: string; href: string };
  secondaryButton: { text: string; href: string };
  floatingCards?: [FloatingCard, FloatingCard] | FloatingCard[];
  textAnimation?: "slide-up" | "fade-blur" | "fade";
  screens?: string[];
} & ({ imageSrc?: string; videoSrc?: string });

const HeroBillboardBrandFloatingCards = ({
  brand,
  description,
  primaryButton,
  secondaryButton,
  imageSrc,
  videoSrc,
  floatingCards,
  screens: propScreens,
}: HeroBillboardBrandFloatingCardsProps) => {
  const mediaFromProps = [
    ...(imageSrc ? [imageSrc] : []),
    ...(videoSrc ? [videoSrc] : []),
    ...(floatingCards
      ? (floatingCards.map((c) => c.imageSrc || c.videoSrc).filter(Boolean) as string[])
      : []),
  ];

  const screens = propScreens && propScreens.length > 0 ? propScreens : mediaFromProps;

  return (
    <ScreenWellHero
      brand={brand}
      description={description}
      primaryButton={primaryButton}
      secondaryButton={secondaryButton}
      screens={screens}
      length={2.5}
    />
  );
};

export default HeroBillboardBrandFloatingCards;
