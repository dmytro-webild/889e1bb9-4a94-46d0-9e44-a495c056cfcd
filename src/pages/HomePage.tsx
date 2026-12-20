import HeroBillboardBrandFloatingCards from "@/components/sections/hero/HeroBillboardBrandFloatingCards";
import GalleryCupTrack from "@/components/sections/gallery/GalleryCupTrack";
import FeaturesFilterGrid from "@/components/sections/features/FeaturesFilterGrid";
import MetricsCupCounters from "@/components/sections/metrics/MetricsCupCounters";
import FaqGlassRows from "@/components/sections/faq/FaqGlassRows";
import ContactBar from "@/components/sections/contact/ContactBar";
import AuroraBackground from "@/components/backgrounds/AuroraBackground";
import LoaderSwirl from "@/components/loaders/LoaderSwirl";
import { Mail, MessageCircle, Phone } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <AuroraBackground
        className="fixed"
      />

      <LoaderSwirl

      />

      <div id="hero" data-webild-section="HeroBillboardBrandFloatingCards" data-webild-section-id="HeroBillboardBrandFloatingCards-1" data-section="hero">
        <HeroBillboardBrandFloatingCards
          textAnimation="slide-up"
          brand="KANOMU"
          description="IT LIVES TO ASSIST YOU. Shop your daily essentials from the comfort of home, delivered right to your doorstep."
          primaryButton={{
            text: "Shop Now",
            href: "#menu"
          }}
          secondaryButton={{
            text: "Contact Us",
            href: "#contact"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/person-shopping_1048-1695.jpg"
          floatingCards={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/real-food-pyramid-arrangement-still-life_23-2150239005.jpg?_wi=1",
              name: "Fresh Produce"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/bunch-colorful-uncooked-pasta-bowls-wooden-table-with-carved-cloth_114579-62080.jpg",
              name: "Daily Staples"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryCupTrack" data-webild-section-id="GalleryCupTrack-1" data-section="gallery" data-scene>
        <GalleryCupTrack
          tag="Community Store"
          title="Inside Kanomu Shopping Centre"
          items={[
            {
              title: "Fresh Produce",
              imageSrc: "https://img.b2bpic.net/free-photo/various-fruits-with-vegetable-wood-background_1150-4875.jpg",
              imageAlt: "Various fruits with vegetable on wood background"
            },
            {
              title: "Grocery Shelves",
              imageSrc: "https://img.b2bpic.net/free-photo/real-food-pyramid-arrangement-still-life_23-2150239005.jpg?_wi=2",
              imageAlt: "assorted fresh produce and grains"
            },
            {
              title: "Pantry Staples",
              imageSrc: "https://img.b2bpic.net/free-photo/cooking-concept-with-variety-raw-pasta-marble-surface_114579-45684.jpg",
              imageAlt: "Cooking concept with variety of raw pasta on marble surface. "
            },
            {
              title: "Doorstep Delivery",
              imageSrc: "https://img.b2bpic.net/free-photo/medium-shot-delivery-guy-with-motorcycle-pizza_23-2148247977.jpg",
              imageAlt: "Medium shot delivery guy with motorcycle and pizza"
            },
            {
              title: "Order Fulfillment",
              imageSrc: "https://img.b2bpic.net/free-photo/delivery-woman-holding-clipboard-pen-t-shirt-pants-cap-looking-cheery_176474-12217.jpg",
              imageAlt: "Delivery woman holding clipboard and pen in t-shirt, pants, cap and looking cheery"
            },
            {
              title: "Everyday Care",
              imageSrc: "https://img.b2bpic.net/free-photo/composition-cleaning-objects_23-2148104552.jpg",
              imageAlt: "Composition of cleaning objects"
            },
            {
              title: "Daily Essentials",
              imageSrc: "https://img.b2bpic.net/free-photo/horizontal-shot-surprised-amazed-curly-haired-young-woman-embraces-fresh-vegetables-fruits-wrapped-paper-reacts-something-unexpected-carries-grocery-isolated-brown-background_273609-62770.jpg",
              imageAlt: "Horizontal shot of surprised amazed curly haired young woman embraces fresh vegetables and fruits wrapped in paper reacts to something unexpected carries grocery isolated over brown background"
            },
            {
              title: "Hygiene Supplies",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-medical-mask-with-hand-sanitizer-copy-space_23-2148781180.jpg",
              imageAlt: "Flat lay of medical mask with hand sanitizer and copy space"
            }
          ]}
        />
      </div>

      <div id="menu" data-webild-section="FeaturesFilterGrid" data-webild-section-id="FeaturesFilterGrid-1" data-section="menu">
        <FeaturesFilterGrid
          textAnimation="slide-up"
          tag="Store Items"
          title="Browse Fresh Goods"
          description="Select daily groceries, pantry items, and household essentials available for fast local delivery to your door."
          categories={[
            "Fresh Produce",
            "Pantry Staples",
            "Home & Care"
          ]}
          items={[
            {
              name: "Fresh Vegetables",
              category: "Fresh Produce",
              imageSrc: "https://img.b2bpic.net/free-photo/different-types-vegetables-container-wooden-backdrop_23-2147926330.jpg"
            },
            {
              name: "Organic Fruits",
              category: "Fresh Produce",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-fruits-braided-bowl_23-2147717621.jpg"
            },
            {
              name: "Fresh Herbs",
              category: "Fresh Produce",
              imageSrc: "https://img.b2bpic.net/free-photo/fresh-healthy-food-avocabo-brussel-sprouts-cucumbers-red-yellow-green-peppers_8353-8734.jpg"
            },
            {
              name: "Whole Grains",
              category: "Pantry Staples",
              imageSrc: "https://img.b2bpic.net/free-photo/scattered-nectarines-with-juice-from-paper-bag-pink-table-flat-lay_176474-8899.jpg"
            },
            {
              name: "Artisan Pasta",
              category: "Pantry Staples",
              imageSrc: "https://img.b2bpic.net/free-photo/bowls-full-raw-beans-wooden-spoons_114579-62898.jpg"
            },
            {
              name: "Coffee Beans",
              category: "Pantry Staples",
              imageSrc: "https://img.b2bpic.net/free-photo/red-green-fusilli-pastas-with-thin-spaghetti-bowl-towel-marble-background_114579-59587.jpg"
            },
            {
              name: "Hand Sanitizer",
              category: "Home & Care",
              imageSrc: "https://img.b2bpic.net/free-photo/eco-cleaning-products-skincare_23-2148811619.jpg"
            },
            {
              name: "Cleaning Spray",
              category: "Home & Care",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-sanitizer-gel-hand-hygiene-corona-virus-protection-social-distancing-stay-home-self-quarantine-time-coronavirus-concept_7861-2483.jpg"
            }
          ]}
          allLabel="All"
        />
      </div>

      <div id="metrics" data-webild-section="MetricsCupCounters" data-webild-section-id="MetricsCupCounters-1" data-section="metrics">
        <MetricsCupCounters
          tag="Fast Delivery"
          title="Doorstep Delivery Services"
          imageSrc="https://img.b2bpic.net/free-photo/young-smiling-happy-delivery-guy-red-uniform-sitting-scooter-holding-paper-bag-white-wall_179666-33655.jpg"
          imageAlt="Young smiling happy delivery guy in red uniform sitting on scooter holding paper bag on white wall"
          items={[
            {
              value: 24,
              suffix: "/7",
              label: "Service availability"
            },
            {
              value: 30,
              suffix: "m",
              label: "Average delivery"
            },
            {
              value: 100,
              suffix: "%",
              label: "Freshness guaranteed"
            },
            {
              value: 500,
              suffix: "+",
              label: "Daily orders served"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqGlassRows" data-webild-section-id="FaqGlassRows-1" data-section="faq">
        <FaqGlassRows
          tag="Help"
          title="Frequently Asked Questions"
          description="Answers to common questions about our shopping and delivery process."
          imageSrc="https://img.b2bpic.net/free-photo/young-pretty-postwoman-holding-paper-bag-ringing-doorbell-confident-brunette-deliverywoman-red-uniform-doing-her-job-delivering-order-foot-food-delivery-service-post-concept_74855-12068.jpg"
          imageAlt="Young pretty postwoman holding paper bag and ringing doorbell. Confident brunette deliverywoman in red uniform doing her job and delivering order on foot. Food delivery service and post concept"
          imageLabel="Fast delivery"
          items={[
            {
              title: "How can I order goods online?",
              description: "Simply browse our categories, add items to your basket, and submit your inquiry through our contact form."
            },
            {
              title: "Do you offer doorstep delivery?",
              description: "Yes, we have a fleet of delivery motorbikes covering designated areas."
            },
            {
              title: "Are products always in stock?",
              description: "We update our stock daily. If an item is shown, it is typically available."
            },
            {
              title: "What are your operating hours?",
              description: "We offer 24/7 service availability for online product browsing and inquiry submissions."
            },
            {
              title: "How can I reach customer support?",
              description: "You can contact us via email at hello@example.com or send a direct message through our website contact form."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactBar" data-webild-section-id="ContactBar-1" data-section="contact">
        <ContactBar
          textAnimation="slide-up"
          tag="Connect"
          title="Reach Out to Our Team"
          options={[
            {
              icon: MessageCircle,
              label: "WhatsApp",
              href: "https://wa.me/12028472910"
            },
            {
              icon: Mail,
              label: "Email",
              href: "#contact"
            },
            {
              icon: Phone,
              label: "Call",
              href: "tel:+12028472910"
            }
          ]}
        />
      </div>
    </>
  );
}
