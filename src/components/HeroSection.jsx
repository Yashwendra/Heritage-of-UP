function HeroSection() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
      <div className="space-y-5">
        <div className="inline-flex items-center rounded-full bg-heritage-100 px-4 py-1 text-sm font-semibold text-heritage-900 shadow-sm">
          Discover UP’s heritage
        </div>
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            Heritage of Uttar Pradesh
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
            A modern React app with Tailwind UI that showcases cultural landmarks, heritage stories, and immersive programs across UP.
          </p>
        </div>
      </div>

      <div className="rounded-[2rem] bg-gradient-to-br from-heritage-100 via-white to-slate-100 p-6 shadow-2xl shadow-slate-200/60">
        <div className="space-y-4">
          <div className="rounded-3xl bg-white p-5 shadow-sm shadow-slate-200/50">
            <p className="text-sm uppercase tracking-[0.2em] text-heritage-700">Featured Experience</p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-900">The Grand Ganges Trail</h2>
            <p className="mt-2 text-slate-600">Explore sacred rivers, historic ghats, and timeless rituals in Varanasi and nearby towns.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-heritage-900">120+</p>
              <p className="mt-1 text-sm text-slate-600">Sites curated</p>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-sm font-semibold text-heritage-900">45+</p>
              <p className="mt-1 text-sm text-slate-600">Cultural programs</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;
