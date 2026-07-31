import { useState, useEffect } from 'react';
import API from '../api/axiosInstance';
import ListingCard from '../components/ListingCard';
import CategoryFilter from '../components/CategoryFilter';
import { Loader2, AlertCircle } from 'lucide-react';

export default function HomePage({ searchKeyword }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showTaxInfo, setShowTaxInfo] = useState(false);

  useEffect(() => {
    fetchListings();
  }, [selectedCategory, searchKeyword]);

  const fetchListings = async () => {
    setLoading(true);
    setError('');
    try {
      let url = '/listings';
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (searchKeyword) params.append('search', searchKeyword);
      
      if (params.toString()) {
        url += `?${params.toString()}`;
      }

      const res = await API.get(url);
      if (res.data.success) {
        setListings(res.data.listings);
      }
    } catch (err) {
      console.error("Error fetching listings:", err);
      setError("Failed to load listings. Please check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pb-16">
      
      {/* Category Filter Bar with Tax Toggle Button */}
      <CategoryFilter
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        showTaxInfo={showTaxInfo}
        onToggleTax={() => setShowTaxInfo(!showTaxInfo)}
      />

      {/* Main Listings Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Loading Spinner */}
        {loading ? (
          <div className="flex flex-col items-center justify-center py-24 text-slate-500">
            <Loader2 className="w-10 h-10 animate-spin text-rose-500 mb-3" />
            <p className="text-sm font-medium">Finding unique stays for you...</p>
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-20 text-rose-600 bg-rose-50 rounded-3xl p-8 max-w-lg mx-auto">
            <AlertCircle className="w-10 h-10 mb-2" />
            <p className="font-semibold text-center">{error}</p>
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-3xl border border-slate-100 p-12 max-w-md mx-auto shadow-xs">
            <p className="text-4xl mb-3">🏡</p>
            <h3 className="text-xl font-bold text-slate-900 mb-1">No listings found</h3>
            <p className="text-sm text-slate-500">Try changing your category filter or search keywords.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing._id} listing={listing} showTaxInfo={showTaxInfo} />
            ))}
          </div>
        )}

      </div>

    </div>
  );
}
