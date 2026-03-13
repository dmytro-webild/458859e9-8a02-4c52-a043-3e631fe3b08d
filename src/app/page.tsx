"use client"

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import HeroSplitDualMedia from '@/components/sections/hero/HeroSplitDualMedia';
import TestimonialCardFifteen from '@/components/sections/testimonial/TestimonialCardFifteen';
import SplitAbout from '@/components/sections/about/SplitAbout';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import ContactText from '@/components/sections/contact/ContactText';
import FooterCard from '@/components/sections/footer/FooterCard';
import { Sparkles, Heart, UtensilsCrossed, CheckCircle, Leaf, Star, Home, Music, Users, Cake, Instagram, MapPin, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="largeSmall"
      background="floatingGradient"
      cardStyle="gradient-mesh"
      primaryButtonStyle="diagonal-gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="bold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleFullscreen
          navItems={[
            { name: "Menu", id: "menu" },
            { name: "About", id: "about" },
            { name: "Catering", id: "catering" },
            { name: "Location", id: "location" },
            { name: "Contact", id: "contact" }
          ]}
          brandName="Rashim's Kitchen"
          bottomLeftText="Authentic North Indian Cuisine"
          bottomRightText="Zurich"
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroSplitDualMedia
          title="Zurich's Hidden Gem for Authentic Indian Cuisine"
          description="Freshly prepared North Indian dishes, homemade recipes, and warm hospitality that makes every guest feel like family. Rashim's Kitchen brings generations of culinary tradition to the heart of Zurich."
          background={{ variant: "radial-gradient" }}
          tag="Premium Dining Experience"
          tagIcon={Sparkles}
          tagAnimation="slide-up"
          buttons={[
            { text: "View Menu", href: "#menu" },
            { text: "Reserve a Table", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          mediaItems={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/traditional-spanish-gazpacho-soup_123827-35967.jpg?_wi=1",              imageAlt: "Creamy butter chicken with authentic Indian spices"
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/top-view-pakistan-meal-composition-with-copy-space_23-2148821532.jpg?_wi=1",              imageAlt: "Fragrant chicken biryani with basmati rice"
            }
          ]}
          mediaAnimation="slide-up"
          rating={5}
          ratingText="5.0 Google Rating | Best Indian Restaurant in Zurich"
          ariaLabel="Hero section showcasing Rashim's Kitchen authentic Indian cuisine"
          className="w-full"
          containerClassName="py-20 md:py-32"
          titleClassName="text-5xl md:text-7xl font-bold tracking-tight"
          descriptionClassName="text-lg md:text-xl leading-relaxed"
          buttonContainerClassName="flex flex-col sm:flex-row gap-4 mt-8"
          ratingClassName="mt-8 flex items-center gap-2"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFifteen
          testimonial="Best Indian restaurant I've tried in Switzerland in 5 years. Every dish is prepared with care and authentic flavors that transport you to India. The service is warm, attentive, and genuinely welcoming."
          rating={5}
          author="Roberto Pruneri"
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/portrait-professional-men-face_23-2148782158.jpg", alt: "Roberto Pruneri" }
          ]}
          ratingAnimation="slide-up"
          avatarsAnimation="slide-up"
          useInvertedBackground={false}
          ariaLabel="Customer testimonial from Roberto Pruneri"
          containerClassName="py-16 md:py-24"
          testimonialClassName="text-xl md:text-2xl font-semibold leading-relaxed mb-6"
        />
      </div>

      <div id="about" data-section="about">
        <SplitAbout
          title="Cooking With Love Since Day One"
          description="Rashim's Kitchen was born from a passion for sharing authentic Indian flavors with Zurich. Every dish is prepared fresh using traditional recipes passed down through generations. Guests often say the experience feels like eating at home — surrounded by warmth, kindness, and incredible food."
          tag="Family Heritage"
          tagIcon={Heart}
          tagAnimation="slide-up"
          bulletPoints={[
            {
              title: "Homemade Recipes",              description: "Traditional North Indian recipes passed down through generations",              icon: UtensilsCrossed
            },
            {
              title: "Fresh Ingredients",              description: "Sourced daily for maximum quality and authenticity",              icon: CheckCircle
            },
            {
              title: "Vegan & Vegetarian",              description: "Diverse menu celebrating plant-based Indian cuisine",              icon: Leaf
            },
            {
              title: "Authentic North Indian",              description: "True flavors from Punjab and beyond",              icon: Sparkles
            },
            {
              title: "Family Hospitality",              description: "Warmth and care in every interaction",              icon: Heart
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/friends-eating-drinking-get-together_23-2149187017.jpg"
          imageAlt="Rashim's Kitchen authentic Indian kitchen and family hospitality"
          mediaAnimation="slide-up"
          imagePosition="right"
          textboxLayout="default"
          useInvertedBackground={true}
          containerClassName="py-20 md:py-32"
          titleClassName="text-4xl md:text-6xl font-bold"
          descriptionClassName="text-lg leading-relaxed mt-6"
        />
      </div>

      <div id="signature-dishes" data-section="signature-dishes">
        <ProductCardOne
          title="Signature Dishes"
          description="Experience the most beloved flavors from Rashim's Kitchen. Each dish is crafted with passion, fresh ingredients, and authentic North Indian traditions."
          tag="Culinary Favorites"
          tagIcon={Star}
          tagAnimation="slide-up"
          products={[
            {
              id: "butter-chicken",              name: "Butter Chicken",              price: "CHF 18",              imageSrc: "http://img.b2bpic.net/free-photo/traditional-spanish-gazpacho-soup_123827-35967.jpg?_wi=2",              imageAlt: "Creamy butter chicken with authentic spices"
            },
            {
              id: "biryani",              name: "Chicken Biryani",              price: "CHF 19",              imageSrc: "http://img.b2bpic.net/free-photo/top-view-pakistan-meal-composition-with-copy-space_23-2148821532.jpg?_wi=2",              imageAlt: "Fragrant chicken biryani with basmati rice"
            },
            {
              id: "paneer",              name: "Paneer Tikka Masala",              price: "CHF 17",              imageSrc: "http://img.b2bpic.net/free-photo/mash-with-food-wrapped-lavash_140725-3785.jpg",              imageAlt: "Creamy paneer tikka masala vegetarian dish"
            },
            {
              id: "naan",              name: "Fresh Naan",              price: "CHF 5",              imageSrc: "http://img.b2bpic.net/free-photo/side-view-chebureks-kutab-fried-chebureks-with-cheese-herbs-meat-with-sauce-dark-wooden-table_176474-2484.jpg",              imageAlt: "Warm fresh naan bread from tandoor"
            },
            {
              id: "chili-chicken",              name: "Chili Chicken",              price: "CHF 16",              imageSrc: "http://img.b2bpic.net/free-photo/sweet-pork-black-bowl-complete-with-cucumbers-long-beans-tomatoes-side-dishes_1150-23004.jpg",              imageAlt: "Spicy chili chicken Indo-Chinese fusion"
            },
            {
              id: "fish-pakora",              name: "Fish Pakora",              price: "CHF 14",              imageSrc: "http://img.b2bpic.net/free-photo/boneless-chicken-with-sauce_23-2149972941.jpg",              imageAlt: "Crispy fish pakora appetizer"
            }
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          containerClassName="py-20 md:py-32"
          textBoxTitleClassName="text-4xl md:text-6xl font-bold"
          textBoxDescriptionClassName="text-lg leading-relaxed mt-4"
          cardClassName="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
        />
      </div>

      <div id="experience" data-section="experience">
        <SplitAbout
          title="More Than a Restaurant — A Home"
          description="Guests don't just come for the food. They come for the warmth, the hospitality, and the feeling of being welcomed like family. Every interaction, every dish, every moment at Rashim's Kitchen is crafted with love."
          tag="Warmth & Hospitality"
          tagIcon={Heart}
          tagAnimation="slide-up"
          bulletPoints={[
            {
              title: "Cozy Atmosphere",              description: "Intimate setting with traditional Indian ambiance",              icon: Home
            },
            {
              title: "Indian Music Ambiance",              description: "Authentic soundscape that transports you to India",              icon: Music
            },
            {
              title: "Friendly Staff",              description: "Genuinely warm service team dedicated to your experience",              icon: Users
            },
            {
              title: "Perfect for Gatherings",              description: "Ideal for celebrations, meetings, and special moments",              icon: Cake
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/friends-eating-restaurant_23-2148172688.jpg"
          imageAlt="Cozy intimate dining at Rashim's Kitchen"
          mediaAnimation="slide-up"
          imagePosition="left"
          textboxLayout="default"
          useInvertedBackground={false}
          containerClassName="py-20 md:py-32"
          titleClassName="text-4xl md:text-6xl font-bold"
          descriptionClassName="text-lg leading-relaxed mt-6"
        />
      </div>

      <div id="social-proof" data-section="social-proof">
        <SocialProofOne
          names={[
            "Roberto Pruneri",            "Naredla Maanvi Reddy",            "Y J",            "Karan Singh",            "Google Reviews",            "TripAdvisor",            "Local Zurich Guides"
          ]}
          title="Trusted by Zurich"
          description="Loved by locals, travelers, and food critics. Rashim's Kitchen consistently receives glowing reviews for authentic flavor, warm hospitality, and unforgettable dining experiences."
          tag="Community Approved"
          tagIcon={Star}
          tagAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
          showCard={true}
          ariaLabel="Social proof section showcasing customer approval"
          containerClassName="py-16 md:py-24"
          textBoxTitleClassName="text-4xl md:text-6xl font-bold"
          textBoxDescriptionClassName="text-lg leading-relaxed mt-4"
          logoTextClassName="text-center font-semibold text-foreground"
        />
      </div>

      <div id="catering" data-section="catering">
        <FeatureCardNine
          title="Catering for Events & Celebrations"
          description="From corporate events to private celebrations, Rashim's Kitchen delivers authentic Indian cuisine your guests will love. We handle everything with professionalism and warmth."
          tag="Event Services"
          tagIcon={Cake}
          tagAnimation="slide-up"
          buttons={[
            { text: "Request Catering", href: "#contact" }
          ]}
          buttonAnimation="slide-up"
          features={[
            {
              id: 1,
              title: "Corporate Events",              description: "Professional catering for business meetings, conferences, and team celebrations",              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/four-smiling-business-people-buffet-table_1262-1832.jpg?_wi=1",                imageAlt: "Corporate catering service"
              },
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/four-smiling-business-people-buffet-table_1262-1832.jpg?_wi=2",                imageAlt: "Corporate event food service"
              }
            },
            {
              id: 2,
              title: "Private Celebrations",              description: "Personalized menu and service for birthdays, anniversaries, and special gatherings",              phoneOne: {
                imageSrc: "http://img.b2bpic.net/free-photo/four-smiling-business-people-buffet-table_1262-1832.jpg?_wi=3",                imageAlt: "Private event catering"
              },
              phoneTwo: {
                imageSrc: "http://img.b2bpic.net/free-photo/four-smiling-business-people-buffet-table_1262-1832.jpg?_wi=4",                imageAlt: "Celebration catering spread"
              }
            }
          ]}
          showStepNumbers={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          containerClassName="py-20 md:py-32"
          textBoxTitleClassName="text-4xl md:text-6xl font-bold"
          textBoxDescriptionClassName="text-lg leading-relaxed"
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Common Questions"
          sideDescription="Everything you need to know about dining and catering at Rashim's Kitchen."
          faqs={[
            {
              id: "q1",              title: "Do you offer vegetarian and vegan options?",              content: "Absolutely! We celebrate plant-based Indian cuisine with paneer dishes, lentil curries, vegetable preparations, and plant-based adaptations of our signature dishes. Our team can accommodate any dietary preferences."
            },
            {
              id: "q2",              title: "Can I make a reservation?",              content: "Yes! We accept reservations for both small and large groups. You can call us directly or use our reservation form. We also welcome walk-ins based on availability."
            },
            {
              id: "q3",              title: "Do you offer takeaway and delivery?",              content: "Yes, we offer takeaway service and have partnerships with delivery platforms. Contact us for details or order through our preferred delivery partners."
            },
            {
              id: "q4",              title: "What are your hours?",              content: "We're open Tuesday to Sunday, 11:30 AM - 2:30 PM for lunch and 5:30 PM - 11:00 PM for dinner. Closed Mondays. Special hours may apply for holidays."
            },
            {
              id: "q5",              title: "Do you cater to large events?",              content: "Yes! We handle everything from intimate gatherings to large corporate events. Contact us to discuss your requirements and we'll create a personalized menu."
            },
            {
              id: "q6",              title: "Are there allergen warnings?",              content: "We take allergies seriously. Please inform us of any dietary restrictions or allergies. Our kitchen team can provide detailed ingredient information."
            }
          ]}
          textPosition="left"
          faqsAnimation="slide-up"
          useInvertedBackground={true}
          showCard={true}
          ariaLabel="Frequently asked questions about Rashim's Kitchen"
          containerClassName="py-20 md:py-32"
          sideTitleClassName="text-4xl md:text-6xl font-bold"
          sideDescriptionClassName="text-lg leading-relaxed mt-4"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Reserve Your Table at Rashim's Kitchen\n\nExperience authentic North Indian cuisine in the heart of Zurich. Contact us to book your table, inquire about catering, or simply say hello."
          animationType="reveal-blur"
          buttons={[
            { text: "Call: +41 44 XXX XXXX", href: "tel:+41441234567" },
            { text: "Email: hello@rashimskitchen.ch", href: "mailto:hello@rashimskitchen.ch" },
            { text: "WhatsApp Order", href: "https://wa.me/41441234567" }
          ]}
          background={{ variant: "radial-gradient" }}
          useInvertedBackground={true}
          ariaLabel="Contact and reservation section"
          containerClassName="py-20 md:py-32"
          textClassName="text-3xl md:text-5xl font-bold"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterCard
          logoText="Rashim's Kitchen"
          copyrightText="© 2025 Rashim's Kitchen Zurich | Authentic North Indian Cuisine"
          socialLinks={[
            { icon: Instagram, href: "https://instagram.com/rashimskitchen", ariaLabel: "Visit our Instagram" },
            { icon: MapPin, href: "https://maps.google.com", ariaLabel: "Find us on Google Maps" },
            { icon: Phone, href: "tel:+41441234567", ariaLabel: "Call us" }
          ]}
          ariaLabel="Footer"
          containerClassName="py-16 md:py-20"
          logoClassName="text-2xl font-bold"
          copyrightTextClassName="text-sm"
        />
      </div>
    </ThemeProvider>
  );
}
