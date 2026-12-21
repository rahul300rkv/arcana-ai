import { ReadingLanding } from "@/components/tarot/ReadingLanding";
import {
  CELTIC_CROSS_CONFIG,
  LOVE_CONFIG,
  ONE_CARD_CONFIG,
  THREE_CARD_CONFIG,
} from "@/data/tarot-landings";
import {
  InteractiveCelticPreviewSpread,
  InteractiveLoveSpread,
  InteractiveOneCardSpread,
} from "@/components/tarot/InlineSpreadWidgets";
import { CelticCrossDiagram } from "@/components/tarot/CelticCrossDiagram";
import { useLanguage } from "@/lib/i18n";
import { getCelticRedesignUi } from "@/locales/celtic-cross-online-i18n";
import { CareerTarotReadingScreen } from "./CareerTarotReadingScreen";
import { ThreeCardTarotScreen } from "./ThreeCardTarotScreen";
import { YesNoTarotScreen } from "./YesNoTarotScreen";

export function OneCardReadingScreen() {
  return <ReadingLanding config={ONE_CARD_CONFIG} interactiveSlot={<InteractiveOneCardSpread />} />;
}

export function ThreeCardReadingScreen() {
  return <ThreeCardTarotScreen />;
}

export function LoveReadingScreen() {
  return <ReadingLanding config={LOVE_CONFIG} interactiveSlot={<InteractiveLoveSpread />} />;
}

export function YesNoReadingScreen() {
  return <YesNoTarotScreen />;
}

export function CareerReadingScreen() {
  return <CareerTarotReadingScreen />;
}

export function CelticCrossReadingScreen() {
  const [language] = useLanguage();
  const redesign = getCelticRedesignUi(language);

  return (
    <ReadingLanding
      config={CELTIC_CROSS_CONFIG}
      interactiveSlot={<InteractiveCelticPreviewSpread />}
      afterInteractiveSlot={<CelticCrossDiagram />}
      enhancedLayout={{
        jumpItems: [
          { href: "#draw-spread", label: redesign.jumpDraw },
          { href: "#layout", label: redesign.jumpLayout },
          { href: "#positions", label: redesign.jumpPositions },
          { href: "#worked-example", label: redesign.jumpExample },
          { href: "#how-it-works", label: redesign.jumpHowItWorks },
          { href: "#faq", label: redesign.jumpFaq },
        ],
        collapsiblePositions: true,
        readMoreLabel: redesign.readMore,
        positionsNote: redesign.traditionNote,
        samplePullFirst: true,
        bottomCtaBody: redesign.bottomCtaBody,
        stickyMobileCtaLabel: redesign.stickyDrawBtn,
        stickyMobileCtaHref: "#draw-spread",
      }}
    />
  );
}
