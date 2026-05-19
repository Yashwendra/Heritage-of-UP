function TabNavigation({ tabs, activeTab, onTabChange }) {
  return (
    <div className="mb-6 flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={`rounded-full px-5 py-3 text-sm font-semibold transition ${
            activeTab === tab.id
              ? 'bg-heritage-900 text-white shadow-lg shadow-heritage-900/20'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export default TabNavigation;
