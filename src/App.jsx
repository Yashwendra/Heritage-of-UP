import { useState } from 'react';
import HeroSection from './components/HeroSection';
import TabNavigation from './components/TabNavigation';
import ProgramTabs from './components/ProgramTabs';
import PopularPlaces from './components/PopularPlaces';

const tabs = [
  { id: 'culture', label: 'Culture' },
  { id: 'heritage', label: 'Heritage' },
  { id: 'programs', label: 'Programs' },
  { id: 'visit', label: 'Visit' }
];

const popularPlaces = [
  {
    name: 'Varanasi',
    region: 'Eastern UP',
    theme: 'Spiritual Culture',
    image: 'https://images.unsplash.com/photo-1522252234503-e356532cafd5?auto=format&fit=crop&w=1000&q=80',
    description: 'The oldest living city in India, Varanasi is the heart of Hindu spirituality, evening aartis, and river rituals on the Ganges.',
    highlights: ['Ganges ghats', 'Banarasi silk', 'Classical music']
  },
  {
    name: 'Agra',
    region: 'Central UP',
    theme: 'Mughal Legacy',
    image: 'https://images.unsplash.com/photo-1549893074-12573c281e07?auto=format&fit=crop&w=1000&q=80',
    description: 'Agra is home to the Taj Mahal, Agra Fort, and a rich Mughal-era culture of marble art and royal cuisine.',
    highlights: ['Taj Mahal', 'Agra Fort', 'Petha sweet']
  },
  {
    name: 'Lucknow',
    region: 'Central UP',
    theme: 'Nawabi Elegance',
    image: 'https://images.unsplash.com/photo-1575936123452-b67c3203c357?auto=format&fit=crop&w=1000&q=80',
    description: 'Lucknow blends poetry, cuisine, and architecture, with chikan embroidery, kebabs, and historic Imambaras.',
    highlights: ['Chikankari craft', 'Awadhi food', 'Heritage halls']
  },
  {
    name: 'Ayodhya',
    region: 'Northern UP',
    theme: 'Mythic Heritage',
    image: 'https://images.unsplash.com/photo-1544792319-860ce6f8af3d?auto=format&fit=crop&w=1000&q=80',
    description: 'Ayodhya is a pilgrimage destination famous for its mythic temples, riverfront ghats, and deep cultural traditions.',
    highlights: ['Ram Janmabhoomi', 'Festival processions', 'Temple heritage']
  }
];

const tabContent = {
  culture: {
    title: 'Living Culture of Uttar Pradesh',
    description: 'Discover folk music, crafts, and local festivals that give UP its unforgettable energy.',
    bullets: ['Classical dance and music', 'Handmade textiles and pottery', 'Seasonal religious fairs']
  },
  heritage: {
    title: 'Historical Heritage Sites',
    description: 'Explore temples, forts, and monuments that tell the story of centuries-old empires.',
    bullets: ['The Taj Mahal and Agra Fort', 'The Kashi Vishwanath corridor', 'Historic Nawabi architecture']
  },
  programs: {
    title: 'Community Programs',
    description: 'Programs designed to preserve cultural heritage and welcome visitors to regional experiences.',
    bullets: ['Guided cultural tours', 'Artisan workshops', 'Heritage storytelling sessions']
  },
  visit: {
    title: 'Plan Your Visit',
    description: 'Find the best itineraries, stay options, and travel tips for an unforgettable trip.',
    bullets: ['Curated travel pathways', 'Local cuisine markers', 'Sustainable tourism insights']
  }
};

function App() {
  const [activeTab, setActiveTab] = useState('culture');

  return (
    <div className="min-h-screen bg-gradient-to-br from-heritage-50 via-white to-slate-100 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-10 rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur">
          <HeroSection />
        </header>

        <main className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <section className="space-y-8">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
              <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />
              <ProgramTabs data={tabContent[activeTab]} />
            </div>

            <PopularPlaces places={popularPlaces} />
          </section>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-heritage-900/95 p-6 text-white shadow-xl shadow-heritage-900/20">
              <h2 className="text-2xl font-semibold">Why This Project Matters</h2>
              <p className="mt-4 text-slate-100/90 leading-7">
                Heritage of UP celebrates regional identity with an elegant app design, a modern tab interface, and intuitive cards for each major theme.
              </p>
              <ul className="mt-6 space-y-3 text-slate-100/90">
                <li>• Clean layout for culture, heritage and travel.</li>
                <li>• Responsive design for desktop and mobile.</li>
                <li>• Tailwind-powered UI using only .js components.</li>
              </ul>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/40">
                <h3 className="text-lg font-semibold text-heritage-900">Heritage Tours</h3>
                <p className="mt-2 text-slate-600">Curated routes through temples, palaces, and festivals.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-lg shadow-slate-200/40">
                <h3 className="text-lg font-semibold text-heritage-900">Cultural Events</h3>
                <p className="mt-2 text-slate-600">Local workshops, music evenings, and artisan showcases.</p>
              </div>
            </div>
          </aside>
        </main>
      </div>
    </div>
  );
}

export default App;
