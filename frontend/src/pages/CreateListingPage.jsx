import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axiosInstance';
import { PlusCircle, Upload, MapPin, Globe, DollarSign, Tag, Loader2, AlertCircle } from 'lucide-react';

export default function CreateListingPage({ showToast }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    country: '',
    category: 'Trending',
  });
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
      if (errors.image) {
        setErrors({ ...errors, image: '' });
      }
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required!';
    if (!formData.description.trim()) newErrors.description = 'Description is required!';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Please enter a valid price per night!';
    if (!formData.location.trim()) newErrors.location = 'Location / City is required!';
    if (!formData.country.trim()) newErrors.country = 'Country is required!';
    if (!imageFile) newErrors.image = 'Property image is required! Please upload a photo.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);

    try {
      const data = new FormData();
      data.append('listing', JSON.stringify(formData));
      data.append('image', imageFile);

      const res = await API.post('/listings', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        if (showToast) showToast('New listing created successfully!', 'success');
        navigate(`/listings/${res.data.listing._id}`);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create listing.';
      if (showToast) showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
        
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
          <div className="p-3 bg-rose-50 text-rose-500 rounded-2xl">
            <PlusCircle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Create a New Listing</h1>
            <p className="text-xs text-slate-500">Share your home with travelers around the world</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g. Modern Beachfront Villa in Goa"
              className={`w-full p-3 bg-slate-50 border rounded-xl outline-none transition text-sm ${
                errors.title ? 'border-rose-500 bg-rose-50/50' : 'border-slate-200 focus:ring-2 focus:ring-rose-500'
              }`}
            />
            {errors.title && (
              <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.title}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
              Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe what makes your space special..."
              className={`w-full p-3 bg-slate-50 border rounded-xl outline-none transition text-sm ${
                errors.description ? 'border-rose-500 bg-rose-50/50' : 'border-slate-200 focus:ring-2 focus:ring-rose-500'
              }`}
            />
            {errors.description && (
              <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.description}
              </p>
            )}
          </div>

          {/* Mandatory Image Upload with Compact Thumbnail Preview */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Upload className="w-3.5 h-3.5 text-rose-500" />
              Upload Property Image <span className="text-rose-500">*</span>
            </label>
            
            <div className={`border-2 border-dashed rounded-2xl p-4 text-center bg-slate-50 hover:bg-slate-100/80 transition cursor-pointer relative ${
              errors.image ? 'border-rose-400 bg-rose-50/30' : 'border-slate-300'
            }`}>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              
              {imagePreview ? (
                <div className="space-y-2 py-2">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="h-36 w-auto max-w-full mx-auto object-cover rounded-xl border border-slate-200 shadow-xs"
                  />
                  <p className="text-xs font-bold text-rose-600">Click to change photo</p>
                </div>
              ) : (
                <div className="py-6 space-y-2">
                  <div className="w-12 h-12 bg-rose-100 text-rose-500 rounded-full flex items-center justify-center mx-auto">
                    <Upload className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-bold text-slate-800">Click to upload property photo</p>
                  <p className="text-xs text-slate-400">Select a photo from your computer</p>
                </div>
              )}
            </div>

            {errors.image && (
              <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" /> {errors.image}
              </p>
            )}
          </div>

          {/* Category & Price (2 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-rose-500" />
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-rose-500 text-sm"
              >
                <option value="Trending">Trending</option>
                <option value="Rooms">Rooms</option>
                <option value="Iconic Cities">Iconic Cities</option>
                <option value="Mountains">Mountains</option>
                <option value="Castles">Castles</option>
                <option value="Amazing Pools">Amazing Pools</option>
                <option value="Camping">Camping</option>
                <option value="Farms">Farms</option>
                <option value="Arctic">Arctic</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-rose-500" />
                Price per Night (₹) <span className="text-rose-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="2500"
                min="1"
                className={`w-full p-3 bg-slate-50 border rounded-xl outline-none transition text-sm ${
                  errors.price ? 'border-rose-500 bg-rose-50/50' : 'border-slate-200 focus:ring-2 focus:ring-rose-500'
                }`}
              />
              {errors.price && (
                <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.price}
                </p>
              )}
            </div>
          </div>

          {/* Location & Country (2 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-rose-500" />
                Location / City <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="e.g. Manali, Himachal Pradesh"
                className={`w-full p-3 bg-slate-50 border rounded-xl outline-none transition text-sm ${
                  errors.location ? 'border-rose-500 bg-rose-50/50' : 'border-slate-200 focus:ring-2 focus:ring-rose-500'
                }`}
              />
              {errors.location && (
                <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.location}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Globe className="w-3.5 h-3.5 text-rose-500" />
                Country <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                placeholder="India"
                className={`w-full p-3 bg-slate-50 border rounded-xl outline-none transition text-sm ${
                  errors.country ? 'border-rose-500 bg-rose-50/50' : 'border-slate-200 focus:ring-2 focus:ring-rose-500'
                }`}
              />
              {errors.country && (
                <p className="text-xs text-rose-500 font-semibold mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.country}
                </p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3.5 rounded-xl transition shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-4"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Publishing Listing...</span>
              </>
            ) : (
              <span>Publish Listing</span>
            )}
          </button>

        </form>

      </div>
    </div>
  );
}
