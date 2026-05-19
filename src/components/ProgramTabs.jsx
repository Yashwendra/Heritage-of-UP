function ProgramTabs({ data }) {
  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-heritage-50 p-7 shadow-inner shadow-slate-100/80">
        <h2 className="text-3xl font-semibold text-slate-900">{data.title}</h2>
        <p className="mt-4 max-w-2xl text-slate-600 leading-7">{data.description}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {data.bullets.map((item) => (
          <div key={item} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/30">
            <p className="text-slate-700">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgramTabs;
