import { useState, useEffect } from 'react';
import { Sparkles, Mail, ClipboardCheck, CheckCircle, Gift } from 'lucide-react';
import './App.css';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function App() {
  const [currentProofIndex, setCurrentProofIndex] = useState(0);
  
  const socialProofs = [
    "✅ Marcus from Austin, TX just claimed their $100 reward",
    "✅ Sarah from Miami, FL just claimed their $100 reward",
    "✅ Jason from Seattle, WA just claimed their $100 reward",
    "✅ Emma from Denver, CO just claimed their $100 reward"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProofIndex((prev) => (prev + 1) % socialProofs.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-pink-50 to-white py-8 px-4 md:px-8">
        <nav className="max-w-6xl mx-auto flex justify-between items-center mb-12">
          <div className="text-3xl font-bold text-pink-400">Crumbl</div>
        </nav>

        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Get a $100 Crumbl Gift Card
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Review your favorite cookie flavors and earn a $100 gift card as a thank you for your feedback.
          </p>

          <button 
            onClick={scrollToTop}
            className="bg-black text-white px-12 py-4 rounded-lg text-xl font-semibold hover:bg-gray-800 transition-colors mb-8"
          >
            START NOW
          </button>

          {/* Social Proof */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-12">
            <div className="bg-white border border-gray-200 px-6 py-3 rounded-lg shadow-sm">
              <p className="text-sm text-gray-700 transition-opacity duration-500">
                {socialProofs[currentProofIndex]}
              </p>
            </div>
            <div className="bg-white border border-gray-200 px-6 py-3 rounded-lg shadow-sm">
              <p className="text-sm text-gray-700">👥 850 users browsing now</p>
            </div>
          </div>

          {/* Gift Card Image */}
          <div className="relative max-w-2xl mx-auto">
            <img 
              src="/gift-card-hero.jpg" 
              alt="Crumbl gift card with illustrated person skateboarding on a cookie"
              className="w-full rounded-2xl shadow-2xl"
              onError={(e) => {
                e.currentTarget.src = 'https://placehold.co/800x500/FFC0CB/white?text=Crumbl+Gift+Card';
              }}
            />
            <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
              <CheckCircle className="text-blue-500" size={20} />
              <span className="text-sm font-semibold text-gray-800">✔️ Verified by TikTok</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-center text-gray-600 mb-16">
            Five simple steps to earn your Crumbl gift card
          </p>

          <div className="grid md:grid-cols-5 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-pink-500" size={32} />
              </div>
              <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                1
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Click 'START NOW'</h3>
              <p className="text-sm text-gray-600">Begin your journey to earning a $100 Crumbl gift card</p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-pink-500" size={32} />
              </div>
              <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                2
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Enter your email and cookie preferences</h3>
              <p className="text-sm text-gray-600">Tell us about your favorite Crumbl flavors</p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardCheck className="text-pink-500" size={32} />
              </div>
              <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                3
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Complete the Crumbl flavor survey</h3>
              <p className="text-sm text-gray-600">Share your honest feedback about cookie experiences</p>
            </div>

            {/* Step 4 */}
            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-pink-500" size={32} />
              </div>
              <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                4
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Finish 5+ simple offers</h3>
              <p className="text-sm text-gray-600">Complete quick tasks like app downloads or surveys</p>
            </div>

            {/* Step 5 */}
            <div className="text-center">
              <div className="bg-pink-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Gift className="text-pink-500" size={32} />
              </div>
              <div className="bg-pink-500 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-3 font-bold">
                5
              </div>
              <h3 className="font-bold text-lg mb-2 text-gray-900">Receive your $100 Crumbl gift card</h3>
              <p className="text-sm text-gray-600">Get your reward delivered via email within 24-48 hours</p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button 
              onClick={scrollToTop}
              className="bg-black text-white px-12 py-4 rounded-lg text-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              START NOW
            </button>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 px-4 md:px-8 bg-pink-50">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-pink-400 text-6xl mb-6">"</div>
          
          <div className="flex justify-center mb-4">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-6 h-6 text-pink-400 fill-current" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            ))}
          </div>

          <blockquote className="text-2xl md:text-3xl italic text-gray-800 mb-6">
            Reviewed a few cookies, got my gift card two days later. I bought six boxes. No regrets.
          </blockquote>

          <p className="text-lg text-gray-600">— Tyler S., Scottsdale, AZ</p>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-center text-gray-600 mb-12">
            Everything you need to know about earning your reward
          </p>

          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left text-lg font-semibold">
                How long does it take?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                Most users complete the entire process in 15-30 minutes. Once you've finished all the required steps, your $100 Crumbl gift card will be delivered to your email within 24-48 hours.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left text-lg font-semibold">
                What kind of offers are required?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                The offers vary but typically include signing up for free trials, downloading mobile apps, completing short surveys, or subscribing to newsletters. You'll need to complete at least 5 offers to qualify for your gift card.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left text-lg font-semibold">
                How will I get the gift card?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                Your $100 Crumbl gift card will be sent directly to the email address you provide. It will arrive as a digital gift card code that you can use at any Crumbl location or online.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left text-lg font-semibold">
                Is this really free?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                Yes! There's no cost to participate. Some of the offers you complete may have their own terms (like free trials that convert to paid subscriptions), so make sure to read each offer's details carefully.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5">
              <AccordionTrigger className="text-left text-lg font-semibold">
                Can I do this more than once?
              </AccordionTrigger>
              <AccordionContent className="text-gray-600">
                This offer is limited to one gift card per person. Each user can only participate once to ensure fairness and availability for everyone.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 md:px-8 bg-gradient-to-b from-pink-50 to-white">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Ready to Get Your Gift Card?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Start now and receive your $100 Crumbl gift card within 24-48 hours
          </p>
          <button 
            onClick={scrollToTop}
            className="bg-black text-white px-12 py-4 rounded-lg text-xl font-semibold hover:bg-gray-800 transition-colors"
          >
            START NOW
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8 px-4 text-center">
        <p className="text-sm">
          © 2025 Crumbl Cookie Rewards. This is an independent promotional offer and is not affiliated with or endorsed by Crumbl Cookies LLC.
        </p>
      </footer>
    </div>
  );
}

export default App
