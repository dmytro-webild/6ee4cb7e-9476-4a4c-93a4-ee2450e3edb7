import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import GalleryGlassScroll from "@/components/sections/gallery/GalleryGlassScroll";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Briefcase, Building2, Code2, Layers, Palette, Search, Server, Smartphone, Truck } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <StrandField

      />

      <LoaderStrandRing
        brand="made by Destiny"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroBadgeCentered" data-webild-section-id="HeroBadgeCentered-1" data-section="hero">
        <HeroBadgeCentered
          introDelay={1.4}
          badge={{
            label: "Launch",
            text: "Your site live by tonight",
            href: "#services"
          }}
          title="Your site live by tonight, built for growth"
          description="Custom web design delivered in five simple steps. Launch a fast website built to convert visitors."
          primaryButton={{
            text: "Start building",
            href: "#contact"
          }}
          secondaryButton={{
            text: "See process",
            href: "#services"
          }}
          images={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/economical-research_1098-15688.jpg",
              imageAlt: "Economical research"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/design-html-web-design-template-concept_53876-120438.jpg",
              imageAlt: "Design HTML Web Design Template Concept"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-beautiful-woman-desk_23-2148481601.jpg",
              imageAlt: "Front view of beautiful woman at desk"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/unrecognizable-elegant-woman-sitting-table-work-using-smartphone_1098-17778.jpg",
              imageAlt: "Unrecognizable elegant woman sitting at table at work and using smartphone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/business-notes-concept-with-wooden-blocks-pen-sage-color-table-high-angle-view_176474-10404.jpg",
              imageAlt: "Business notes concept with wooden blocks, pen on sage color table high angle view."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/virtual-love-handsome-cute-guy-suit-with-wine-distance-computer-date-looking-screen_140725-162534.jpg",
              imageAlt: "Virtual love handsome cute guy in suit with wine on a distance computer date looking at screen"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/smiling-man-talking-his-mobile-device_482257-92825.jpg",
              imageAlt: "Smiling man talking on his mobile device"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-smiling-manager-using-laptop-supervising-team-server-hub_482257-89695.jpg",
              imageAlt: "Portrait of smiling manager using laptop supervising team in server hub"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="services" data-scene>
        <FeaturesStackedGlass
          tag="How we build"
          title="Five steps from discovery"
          titleMuted="to swift deployment."
          items={[
            {
              title: "1. Discovery and vision",
              description: "We map your goals, audience, and functional requirements to define a high-converting digital blueprint.",
              imageSrc: "https://img.b2bpic.net/free-photo/tattooed-hand-drawing-art-work_53876-31701.jpg",
              imageAlt: "Tattooed hand drawing art work",
              button: {
                text: "View services",
                href: "#product"
              }
            },
            {
              title: "2. Design and layout",
              description: "We craft responsive layouts with modern typography, crisp visual hierarchy, and intuitive user flows.",
              imageSrc: "https://img.b2bpic.net/free-photo/calculator-with-coins-table_23-2147931175.jpg",
              imageAlt: "Calculator with coins on table",
              button: {
                text: "View services",
                href: "#product"
              }
            },
            {
              title: "3. Build and launch",
              description: "Clean code development, SEO optimization, speed testing, and domain setup for immediate publishing.",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-wooden-table_53876-20635.jpg",
              imageAlt: "Laptop on a wooden table",
              button: {
                text: "See pricing",
                href: "#pricing"
              }
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="GalleryGlassScroll" data-webild-section-id="GalleryGlassScroll-1" data-section="product" data-scene>
        <GalleryGlassScroll
          tag="Launch services"
          title="Everything needed"
          titleMuted="for your launch."
          items={[
            {
              icon: Code2,
              title: "Web development",
              description: "Clean, fast-loading code built to perform across all modern web browsers.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-focused-programer-writing-code-looking-multiple-computer-screens-displaying-programming-language-algorithm-software-developer-coding-while-colleagues-doing-teamwork-background_482257-43996.jpg",
              imageAlt: "Portrait of focused programer writing code looking at multiple computer screens displaying programming language algorith"
            },
            {
              icon: Palette,
              title: "UI and UX design",
              description: "Intuitive site layouts tailored to match your brand style and identity.",
              imageSrc: "https://img.b2bpic.net/free-photo/scenery-designers-work_23-2149741797.jpg",
              imageAlt: "Scenery designers at work"
            },
            {
              icon: Search,
              title: "SEO optimization",
              description: "Search-engine metadata setup helping local customers find your site quickly.",
              imageSrc: "photo://hands working on laptop displaying analytics diagram",
              imageAlt: "Hands working on a laptop with a diagram on it"
            },
            {
              icon: Server,
              title: "Domain and hosting",
              description: "Connecting your custom domain address with fast and secure cloud hosting.",
              imageSrc: "photo://data center administrator using laptop in server room",
              imageAlt: "Data center admin using isolated screen laptop to automate anomaly detection server farm worker"
            },
            {
              icon: Smartphone,
              title: "Mobile responsiveness",
              description: "Adaptive site layouts that display crisp typography on phones and tablets.",
              imageSrc: "photo://person using smartphone with modern app interface outdoors",
              imageAlt: "Young woman with smartphone template in nature"
            }
          ]}
        />
      </div>

      <div id="pricing" data-webild-section="PricingHairlineCards" data-webild-section-id="PricingHairlineCards-1" data-section="pricing">
        <PricingHairlineCards
          tag="Packages"
          title="Clear project"
          titleMuted="pricing."
          primaryButton={{
            text: "Start building",
            href: "#contact"
          }}
          items={[
            {
              title: "Essential",
              price: "$499",
              unit: "one-time",
              description: "Ideal for single-page sites and quick launches.",
              features: [
                "Responsive layout design",
                "Basic SEO optimization",
                "Contact form integration"
              ]
            },
            {
              title: "Growth",
              price: "$999",
              unit: "one-time",
              description: "Complete setup for active small businesses.",
              features: [
                "Multi-section homepage",
                "Domain mapping and hosting setup",
                "Final quality check testing"
              ]
            },
            {
              title: "Scale",
              price: "$1999",
              unit: "one-time",
              description: "Custom builds for established companies.",
              features: [
                "Custom layout blueprints",
                "Advanced SEO optimization",
                "Guided launch walkthrough"
              ]
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialLogoCarousel" data-webild-section-id="TestimonialLogoCarousel-1" data-section="testimonial">
        <TestimonialLogoCarousel
          tag="Client feedback"
          title="What recent"
          titleMuted="founders say."
          secondaryButton={{
            text: "Start your project",
            href: "#contact"
          }}
          testimonials={[
            {
              quote: "They launched our consulting website in a single day. The mobile responsiveness and high-contrast styling brought in three new client inquiries immediately.",
              name: "Katie Bennett",
              role: "Founder",
              company: "Bennett Co",
              icon: Briefcase
            },
            {
              quote: "Our custom site layout was ready ahead of schedule. Clear pricing, sharp typography, and seamless contact integration made the setup completely effortless.",
              name: "Owen Murphy",
              role: "Director",
              company: "Murphy Freight",
              icon: Truck
            },
            {
              quote: "Working with made by Destiny got our platform online fast without technical headaches. Our visitors compliment the clean dark theme and speed every week.",
              name: "Jessica Webb",
              role: "Owner",
              company: "Webb Studio",
              icon: Layers
            },
            {
              quote: "The design outline matched our goals perfectly. Having our customized agency site deployed in 24 hours was a game changer for our launching team.",
              name: "Luke Turner",
              role: "Managing Partner",
              company: "Turner Works",
              icon: Building2
            }
          ]}
          labels={{
            previous: "Previous",
            next: "Next"
          }}
        />
      </div>

      <div id="faq" data-webild-section="FaqCardGrid" data-webild-section-id="FaqCardGrid-1" data-section="faq">
        <FaqCardGrid
          tag="Questions"
          title="Before you begin"
          titleMuted="Clear launch answers."
          items={[
            {
              title: "How quickly can my site go live?",
              description: "With your assets ready, we complete discovery, design layout, and technical deployment in one day."
            },
            {
              title: "Do I retain full ownership of my domain?",
              description: "Yes, you own 100% of your domain name, hosting account, and website code."
            },
            {
              title: "Will my site work properly on mobile phones?",
              description: "Every layout is tested on desktop, tablet, and mobile devices before publication."
            },
            {
              title: "Do you help with domain mapping?",
              description: "We handle the hosting configuration and connect your custom address during step four."
            },
            {
              title: "Are there any hidden recurring fees?",
              description: "No, pricing is completely transparent starting at $499 with no surprise charges."
            },
            {
              title: "How do we get started with the design?",
              description: "Reach out via our contact form to schedule your initial vision and discovery session."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormGlassPhoto" data-webild-section-id="ContactFormGlassPhoto-1" data-section="contact">
        <ContactFormGlassPhoto
          title="Start your web project,"
          titleMuted="we will launch it fast."
          labels={{
            firstName: "First name",
            lastName: "Last name",
            email: "Work email",
            company: "Company name",
            message: "Tell us your site goals"
          }}
          placeholders={{
            firstName: "Alex",
            lastName: "Morgan",
            email: "hello@madebydestiny.com",
            company: "Company Inc.",
            message: "Describe your business goals and key features needed."
          }}
          primaryButton={{
            text: "Start discovery"
          }}
          note="We reply within 24 hours. Your information stays safe with our team."
          successText="Thank you. We will reach out to start your discovery process today."
          imageSrc="photo://creative team working together on laptop at office desk"
          imageAlt="Creative team working together on website project"
        />
      </div>
    </>
  );
}
