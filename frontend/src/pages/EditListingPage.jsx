import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../api/axiosInstance';
import { Edit, Upload, MapPin, Globe, DollarSign, Tag, Loader2, AlertCircle } from 'lucide-react';

export default function EditListingPage({ showToast }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    country: '',
    category: 'Trending',
  });
  const [existingImageUrl, setExistingImageUrl] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchListing();
  }, [id]);

  const fetchListing = async () => {
    try {
      const res = await API.get(`/listings/${id}`);
      if (res.data.success) {
        const l = res.data.listing;
        setFormData({
          title: l.title || '',
          description: l.description || '',
          price: l.price || '',
          location: l.location || '',
          country: l.country || '',
          category: l.category || 'Trending',
        });
        setExistingImageUrl(l.image?.url || '');
      }
    } catch (err) {
      if (showToast) showToast("Failed to load listing data.", "error");
      navigate('/listings');
    } finally {
      setLoading(false);
    }
  };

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
    }
  };

  const validateForm = () => {
    let newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Title is required!';
    if (!formData.description.trim()) newErrors.description = 'Description is required!';
    if (!formData.price || Number(formData.price) <= 0) newErrors.price = 'Please enter a valid price!';
    if (!formData.location.trim()) newErrors.location = 'Location is required!';
    if (!formData.country.trim()) newErrors.country = 'Country is required!';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);

    try {
      const data = new FormData();
      data.append('listing', JSON.stringify(formData));
      if (imageFile) {
        data.append('image', imageFile);
      }

      const res = await API.put(`/listings/${id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      if (res.data.success) {
        if (showToast) showToast('Listing updated successfully!', 'success');
        navigate(`/listings/${id}`);
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update listing.';
      if (showToast) showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-24">
        <Loader2 className="w-8 h-8 animate-spin text-rose-500" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl">
        
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
          <div className="p-3 bg-slate-900 text-white rounded-2xl">
            <Edit className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Edit Your Listing</h1>
            <p className="text-xs text-slate-500">Update pricing, location, or photos</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          
          {/* Title */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={formData.title}
              onChange={handleChange}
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
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Description</label>
            <textarea
              name="description"
              rows="4"
              value={formData.description}
              onChange={handleChange}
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

          {/* Compact Image Upload Box */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
              <Upload className="w-3.5 h-3.5 text-rose-500" />
              Property Photo (Click to Change)
            </label>
            
            <div className="border-2 border-dashed border-slate-300 rounded-2xl p-4 text-center bg-slate-50 hover:bg-slate-100/80 transition cursor-pointer relative">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              
              <div className="space-y-2 py-2">
                <img
                  src={imagePreview || existingImageUrl}
                  alt="Property"
                  className="h-36 w-auto max-w-full mx-auto object-cover rounded-xl border border-slate-200 shadow-xs"
                />
                <p className="text-xs font-bold text-rose-600">Click to upload new photo</p>
              </div>
            </div>
          </div>

          {/* Category & Price (2 Columns) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1 flex items-center gap-1">
                <Tag className="w-3.5 h-3.5 text-rose-500" />
                Category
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
                Price per Night (₹)
              </label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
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
                Location / City
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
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
                Country
              </label>
              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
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

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl transition flex justify-center items-center gap-2 cursor-pointer mt-4"
          >
            {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <span>Update Listing</span>}
          </button>

        </form>

      </div>
    </div>
  );
}
