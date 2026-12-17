import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Programs } from './components/Programs';
import { ImpactStats } from './components/ImpactStats';
import { VolunteerSection } from './components/VolunteerSection';
import { Footer } from './components/Footer';
import { DonateModal } from './components/DonateModal';

export function App() {
  const [donateOpen, setDonateOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-[#141414]">
      <Navbar onOpenDonate={() => setDonateOpen(true)} />
      <main>
        <Hero onOpenDonate={() => setDonateOpen(true)} />
        <section className="border-b border-border bg-[#141414] py-5 text-center text-stone-200">
          <div className="container">
            <p className="mx-auto max-w-4xl text-sm leading-relaxed sm:text-base">
              Our mission is simple: to bring people together through
              compassion, generosity, and collective action to share food,
              clothing, drinking water, and hope with those in need.{' '}
              <span className="font-semibold text-[#F5B727]">
                Our first outreach is planned for 1 January 2027.
              </span>
            </p>
          </div>
        </section>
        <Programs />
        <ImpactStats />
        <VolunteerSection />
      </main>
      <Footer />
      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} />
    </div>
  );
}

export default App;
