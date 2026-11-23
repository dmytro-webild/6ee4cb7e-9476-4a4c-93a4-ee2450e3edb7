import { Outlet } from "react-router-dom";
import NavbarHairline from "@/components/navbars/NavbarHairline";
import FooterQuietColumns from "@/components/sections/footer/FooterQuietColumns";
import { Sparkle } from "lucide-react";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarHairline
          brand="Brand"
          logoIcon={Sparkle}
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Use cases",
              href: "#product"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Book a call",
            href: "#contact"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterQuietColumns
          brand="Brand"
          brandIcon={Sparkle}
          description="A Lisbon studio that builds and runs automation, so your team can focus on the work that matters."
          columns={[
            {
              title: "Studio",
              items: [
                {
                  label: "Services",
                  href: "#services"
                },
                {
                  label: "Use cases",
                  href: "#product"
                },
                {
                  label: "Pricing",
                  href: "#pricing"
                },
                {
                  label: "FAQ",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Company",
              items: [
                {
                  label: "About",
                  href: "#contact"
                },
                {
                  label: "Journal",
                  href: "#contact"
                },
                {
                  label: "Contact",
                  href: "#contact"
                },
                {
                  label: "Privacy",
                  href: "#"
                }
              ]
            },
            {
              title: "Social",
              items: [
                {
                  label: "LinkedIn",
                  href: "#"
                },
                {
                  label: "GitHub",
                  href: "#"
                },
                {
                  label: "Instagram",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Brand, Lisbon"
        />
      </footer>
    </div>
  );
}
