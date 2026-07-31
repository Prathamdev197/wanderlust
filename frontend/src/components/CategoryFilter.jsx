import { Flame, BedDouble, Building2, Mountain, Castle, Waves, Tent, TreePine, Snowflake, Sparkles } from 'lucide-react';

const categories = [
  { name: 'All', icon: Sparkles },
  { name: 'Trending', icon: Flame },
  { name: 'Rooms', icon: BedDouble },
  { name: 'Iconic Cities', icon: Building2 },
  { name: 'Mountains', icon: Mountain },
  { name: 'Castles', icon: Castle },
  { name: 'Amazing Pools', icon: Waves },
  { name: 'Camping', icon: Tent },
  { name: 'Farms', icon: TreePine },
  { name: 'Arctic', icon: Snowflake },
];

export default function CategoryFilter({ selectedCategory, onSelectCategory, showTaxInfo, onToggleTax }) {
  return (
    <div className="bg-white border-b border-slate-200 py-3.5 mb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col min-[990px]:flex-row items-center justify-between gap-4">
        
        {/* Category Icons Scroll Container */}
        <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar w-full min-[990px]:w-auto py-1">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = selectedCategory === cat.name;
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`flex flex-col items-center gap-1.5 min-w-max pb-1 border-b-2 transition-all cursor-pointer ${
                  isSelected
                    ? 'border-slate-900 text-slate-900 font-bold scale-105'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300 font-semibold'
                }`}
              >
                <Icon className={`w-5 h-5 ${isSelected ? 'text-rose-500' : 'text-slate-600'}`} />
                <span className="text-xs sm:text-sm tracking-tight">{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* Display Total After Taxes Toggle Button */}
        <div 
          onClick={onToggleTax}
          className="flex items-center justify-between min-[990px]:justify-start w-full min-[990px]:w-auto bg-slate-50 border border-slate-200 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-100 transition cursor-pointer select-none shrink-0"
        >
          <span>Display total after taxes</span>
          <button
            type="button"
            className={`w-10 h-5.5 flex items-center rounded-full p-0.5 transition-colors duration-300 ml-2.5 ${
              showTaxInfo ? 'bg-rose-500' : 'bg-slate-300'
            }`}
          >
            <div
              className={`bg-white w-4.5 h-4.5 rounded-full shadow-md transform transition-transform duration-300 ${
                showTaxInfo ? 'translate-x-4.5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

      </div>
    </div>
  );
}
