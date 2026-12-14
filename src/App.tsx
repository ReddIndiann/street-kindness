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
