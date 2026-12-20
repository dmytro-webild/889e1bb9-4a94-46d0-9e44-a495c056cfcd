import { Outlet } from "react-router-dom";
import NavbarFullscreen from "@/components/navbars/NavbarFullscreen";
import FooterBrand from "@/components/sections/footer/FooterBrand";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarFullscreen
          logo="KANOMU SHOPPING CENTRE"
          navItems={[
            {
              name: "Products",
              href: "#menu"
            },
            {
              name: "Delivery",
              href: "#metrics"
            },
            {
              name: "About",
              href: "#gallery"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          ctaButton={{
            text: "Contact Us",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterBrand
          brand="KANOMU SHOPPING CENTRE"
          columns={[
            {
              items: [
                {
                  label: "Fresh Produce",
                  href: "#menu"
                },
                {
                  label: "Daily Essentials",
                  href: "#menu"
                },
                {
                  label: "Community Marketplace",
                  href: "#gallery"
                }
              ]
            },
            {
              items: [
                {
                  label: "About Our Store",
                  href: "#gallery"
                },
                {
                  label: "Motorbike Delivery",
                  href: "#metrics"
                },
                {
                  label: "Help & FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              items: [
                {
                  label: "Submit Inquiry",
                  href: "#contact"
                },
                {
                  label: "Contact Support",
                  href: "#contact"
                },
                {
                  label: "Back to Top",
                  href: "#hero"
                }
              ]
            }
          ]}
        />
      </footer>
    </div>
  );
}
