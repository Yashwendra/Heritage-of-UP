import { useState } from 'react';

function PlaceHighlight({ place, onOpen }) {
  const shortDescription =
    place.description.length > 120 ? `${place.description.slice(0, 120).trim()}...` : place.description;

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-heritage-50 shadow-sm shadow-slate-200/30">
      <div className="relative h-56 overflow-hidden bg-slate-100">
        <img
          src={place.image}
          alt={place.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div className="p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-heritage-700">{place.region}</p>
            <h3 className="mt-3 text-2xl font-semibold text-slate-900">{place.name}</h3>
          </div>
          <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-heritage-900 shadow-sm">
            {place.theme}
          </span>
        </div>

        <p className="mt-4 text-slate-600 leading-7">{shortDescription}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {place.highlights.map((highlight) => (
            <span
              key={highlight}
              className="rounded-full bg-white px-3 py-2 text-sm text-slate-700 shadow-sm"
            >
              {highlight}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => onOpen(place)}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-heritage-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-heritage-700"
        >
          View details
        </button>
      </div>
    </article>
  );
}

function PlaceModal({ place, onClose }) {
  if (!place) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4">
      <div className="w-full max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl shadow-slate-900/30">
        <div className="relative h-80 overflow-hidden bg-slate-100">
          <img
            src={place.image}
            alt={place.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm hover:bg-white"
          >
            Close
          </button>
        </div>

        <div className="space-y-6 p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-heritage-700">{place.region}</p>
              <h2 className="mt-2 text-4xl font-semibold text-slate-900">{place.name}</h2>
            </div>
            <span className="inline-flex rounded-full bg-heritage-100 px-4 py-2 text-sm font-semibold text-heritage-900 shadow-sm">
              {place.theme}
            </span>
          </div>

          <p className="text-lg leading-8 text-slate-700">{place.description}</p>

          <div className="grid gap-3 sm:grid-cols-3">
            {place.highlights.map((highlight) => (
              <div key={highlight} className="rounded-3xl border border-slate-200 bg-heritage-50 p-4 text-slate-700">
                {highlight}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PopularPlaces({ places }) {
  const [selectedPlace, setSelectedPlace] = useState(null);

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50">
      <div className="mb-8">
        <p className="text-sm uppercase tracking-[0.3em] text-heritage-700">Popular Destinations</p>
        <h2 className="mt-3 text-3xl font-semibold text-slate-900">Top places to visit in Uttar Pradesh</h2>
        <p className="mt-4 max-w-2xl text-slate-600 leading-7">
          Explore the most popular cultural destinations in Uttar Pradesh, then click any place to read a full description.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {places.map((place) => (
          <PlaceHighlight key={place.name} place={place} onOpen={setSelectedPlace} />
        ))}
      </div>

      <PlaceModal place={selectedPlace} onClose={() => setSelectedPlace(null)} />
    </section>
  );
}

export default PopularPlaces;
