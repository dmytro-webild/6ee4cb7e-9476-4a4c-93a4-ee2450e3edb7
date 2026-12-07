import HeroBadgeCentered from "@/components/sections/hero/HeroBadgeCentered";
import FeaturesStackedGlass from "@/components/sections/features/FeaturesStackedGlass";
import ParticleBento from "@/components/showcase/ParticleBento";
import PricingHairlineCards from "@/components/sections/pricing/PricingHairlineCards";
import TestimonialLogoCarousel from "@/components/sections/testimonial/TestimonialLogoCarousel";
import FaqCardGrid from "@/components/sections/faq/FaqCardGrid";
import ContactFormGlassPhoto from "@/components/sections/contact/ContactFormGlassPhoto";
import StrandField from "@/components/kit/StrandField";
import LoaderStrandRing from "@/components/loaders/LoaderStrandRing";
import { Briefcase, Building2, Layers, Truck } from "lucide-react";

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
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-office-desk-with-growth-chart-laptop-device_23-2148780619.jpg",
              imageAlt: "Top view of office desk with growth chart and laptop device"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/architecture-plan-blueprint-layout-work-concept_53876-125433.jpg",
              imageAlt: "Architecture Plan Blueprint Layout Work Concept"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/fulllength-photo-business-woman-pink-jacket-jeans-working-with-ipad-her-office_197531-25746.jpg",
              imageAlt: "Fulllength photo of business woman in pink jacket and jeans working with iPad in her office"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/view-woman-luffing-camera-with-phone_197531-33692.jpg",
              imageAlt: "View of woman luffing at camera with phone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/business-concept-with-copy-space-office-desk-table-with-pen-focus-analysis-chart-computer-notebook-cup-coffee-desk-vintage-tone-retro-filter-selective-focus_1418-578.jpg",
              imageAlt: "Business concept with copy space. Office desk table with pen focus and analysis chart, computer, notebook, cup of coffee"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-african-american-programer-online-cloud-computing-laptop-sitting-desk-with-multiple-screens-parsing-code-shoulder-view-app-developer-working-user-interface_482257-37333.jpg",
              imageAlt: "Portrait of african american programer online cloud computing on laptop sitting at desk with multiple screens parsing co"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-with-black-jacket-talking-phone_23-2148401404.jpg",
              imageAlt: "Man with black jacket talking on the phone"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/coworkers-office-checking-crosschecking-figures-tablet-laptop_482257-113925.jpg",
              imageAlt: "Coworkers in office checking crosschecking figures on tablet and laptop"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ParticleBento" data-webild-section-id="ParticleBento-1" data-section="services">
        <ParticleBento
          tag="Launch services"
          title="Everything needed"
          titleMuted="for your launch."
          primaryButton={{
            text: "Start building",
            href: "#contact"
          }}
          secondaryButton={{
            text: "See pricing",
            href: "#pricing"
          }}
          items={[
            {
              title: "Web development",
              description: "Clean, fast-loading code built to perform across all modern web browsers.",
              shape: "code"
            },
            {
              title: "UI and UX design",
              description: "Intuitive site layouts tailored to match your brand style and identity.",
              shape: "pen"
            },
            {
              title: "SEO optimization",
              description: "Search-engine metadata setup helping local customers find your site quickly.",
              shape: "chart"
            },
            {
              title: "Domain and hosting",
              description: "Connecting your custom domain address with fast and secure cloud hosting.",
              shape: "globe"
            },
            {
              title: "Mobile responsiveness",
              description: "Adaptive site layouts that display crisp typography on phones and tablets.",
              shape: "screen"
            }
          ]}
        />
      </div>

      <div id="product" data-webild-section="FeaturesStackedGlass" data-webild-section-id="FeaturesStackedGlass-1" data-section="product" data-scene>
        <FeaturesStackedGlass
          tag="How we build"
          title="Five steps from discovery"
          titleMuted="to swift deployment."
          items={[
            {
              title: "1. Discovery and vision",
              description: "We map your goals, audience, and functional requirements to define a high-converting digital blueprint.",
              imageSrc: "https://img.b2bpic.net/free-photo/student-focused-his-design_1098-334.jpg",
              imageAlt: "Student focused on his design",
              button: {
                text: "View services",
                href: "#services"
              }
            },
            {
              title: "2. Design and layout",
              description: "We craft responsive layouts with modern typography, crisp visual hierarchy, and intuitive user flows.",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-laptop-with-blank-white-screen-isolated-black-background-close-up_169016-60615.jpg",
              imageAlt: "Modern laptop with blank white screen isolated on black background Close up",
              button: {
                text: "View services",
                href: "#services"
              }
            },
            {
              title: "3. Build and launch",
              description: "Clean code development, SEO optimization, speed testing, and domain setup for immediate publishing.",
              imageSrc: "photo://clean laptop workspace on wooden table",
              imageAlt: "Laptop on a wooden table",
              button: {
                text: "See pricing",
                href: "#pricing"
              }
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
