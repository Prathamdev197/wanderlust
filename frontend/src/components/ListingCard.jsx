import { Link } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';

export default function ListingCard({ listing, showTaxInfo }) {
  const basePrice = listing.price || 0;
  // Calculate total price including 18% GST when tax toggle is active
  const displayPrice = showTaxInfo ? Math.round(basePrice * 1.18) : basePrice;

  return (
    <Link to={`/listings/${listing._id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
        
        {/* Listing Image */}
        <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
          <img
            src={listing.image?.url || "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&auto=format&fit=crop&q=80"}
            alt={listing.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {listing.category && (
            <span className="absolute top-3 left-3 bg-slate-900/85 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {listing.category}
            </span>
          )}
        </div>

        {/* Card Content with Enhanced Legibility */}
        <div className="p-4.5">
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <h3 className="font-bold text-slate-900 text-base sm:text-lg truncate tracking-tight">
              {listing.title}
            </h3>
            <div className="flex items-center gap-1 text-sm font-bold text-slate-800 shrink-0">
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>4.9</span>
            </div>
          </div>

          <p className="flex items-center gap-1 text-xs sm:text-sm text-slate-600 mb-3">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">{listing.location}, {listing.country}</span>
          </p>

          <div className="flex items-baseline gap-1 mt-2 pt-2.5 border-t border-slate-100">
            <span className="font-extrabold text-slate-900 text-xl">
              ₹{displayPrice.toLocaleString("en-IN")}
            </span>
            <span className="text-sm text-slate-600 font-semibold"> / night</span>
            {showTaxInfo && (
              <span className="text-xs text-rose-600 font-bold ml-1 bg-rose-50 px-2 py-0.5 rounded-md">
                includes 18% GST
              </span>
            )}
          </div>
        </div>

      </div>
    </Link>
  );
}
