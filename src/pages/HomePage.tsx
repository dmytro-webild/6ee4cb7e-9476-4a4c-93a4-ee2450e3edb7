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
              imageSrc: "https://img.b2bpic.net/free-photo/modern-equipped-computer-lab_23-2149241199.jpg",
              imageAlt: "laptop displaying data analytics dashboard"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/authentic-small-youthful-marketing-agency_23-2150167443.jpg",
              imageAlt: "Responsive web desktop screen layout"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/computer-keyboard-wooden-table-night-top-view_169016-50645.jpg",
              imageAlt: "Computer and keyboard on a wooden table at night top view"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/young-man-holding-smartphone-hands-while-making-pause-home-office_158595-5712.jpg",
              imageAlt: "Young man holding smartphone in hands while making a pause in home office"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/empty-architectural-workplace-with-building-model-3d-construction-layout-table-nobody-office-with-computer-tools-used-urban-development-architecture-design_482257-27896.jpg",
              imageAlt: "Empty architectural workplace with building model and 3d construction layout on table. Nobody in office with computer and tools used for urban development and architecture design."
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/side-view-man-working-late-night_23-2150171084.jpg",
              imageAlt: "Side view man working late at night"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/man-studio-reviewing-gaming-keyboard-received-from-sponsoring-brand_482257-124240.jpg",
              imageAlt: "Man in studio reviewing gaming keyboard received from sponsoring brand"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/software-web-developer-coding-html-script-with-online-cloud-server-programming-firewall-security-learning-new-user-interface-terminal-window-with-code-language-application_482257-48034.jpg",
              imageAlt: "Software web developer coding html script with online cloud server and programming firewall security. Learning new user interface on terminal window with code language and application."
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
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-hands-drawing-banners-badges-drawing-book-wooden-table_53876-14480.jpg",
              imageAlt: "Closeup of hands drawing banners badges in drawing book on wooden table",
              button: {
                text: "View services",
                href: "#product"
              }
            },
            {
              title: "2. Design and layout",
              description: "We craft responsive layouts with modern typography, crisp visual hierarchy, and intuitive user flows.",
              imageSrc: "https://img.b2bpic.net/free-photo/startup-plan-business-goals-diagram_53876-124321.jpg",
              imageAlt: "Startup Plan Business Goals Diagram",
              button: {
                text: "View services",
                href: "#product"
              }
            },
            {
              title: "3. Build and launch",
              description: "Clean code development, SEO optimization, speed testing, and domain setup for immediate publishing.",
              imageSrc: "https://img.b2bpic.net/free-photo/laptop-with-copy-space-display-empty-desk-performance-metrics_482257-126532.jpg",
              imageAlt: "Laptop with a copy space display on empty desk next to performance metrics",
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
              imageSrc: "https://img.b2bpic.net/free-photo/man-safeguarding-servers-against-viruses-using-mockup-computer_482257-123482.jpg",
              imageAlt: "Man safeguarding servers against viruses using mockup computer"
            },
            {
              icon: Palette,
              title: "UI and UX design",
              description: "Intuitive site layouts tailored to match your brand style and identity.",
              imageSrc: "https://img.b2bpic.net/free-photo/interior-designer-sitting-desk-using-3d-modeling-software-computer_482257-118919.jpg",
              imageAlt: "Interior designer sitting at desk using 3D modeling software on computer"
            },
            {
              icon: Search,
              title: "SEO optimization",
              description: "Search-engine metadata setup helping local customers find your site quickly.",
              imageSrc: "https://img.b2bpic.net/free-photo/hands-working-laptop-with-diagram-it_1163-2755.jpg",
              imageAlt: "Hands working on a laptop with a diagram on it"
            },
            {
              icon: Server,
              title: "Domain and hosting",
              description: "Connecting your custom domain address with fast and secure cloud hosting.",
              imageSrc: "https://img.b2bpic.net/free-photo/data-center-admin-using-isolated-screen-laptop-automate-anomaly-detection-server-farm-worker_482257-136440.jpg",
              imageAlt: "Data center admin using isolated screen laptop to automate anomaly detection server farm worker"
            },
            {
              icon: Smartphone,
              title: "Mobile responsiveness",
              description: "Adaptive site layouts that display crisp typography on phones and tablets.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-with-smartphone-template-nature_23-2148192725.jpg",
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
          imageSrc="https://img.b2bpic.net/free-photo/woman-holding-network-graphic-overlay-banner_53876-122478.jpg"
          imageAlt="woman holding digital protection display"
        />
      </div>
    </>
  );
}
