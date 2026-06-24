import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Calendar, Edit2, Save, X, Loader2 } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Profile() {
  const { userProfile, updateUserProfile } = useStore();
  const [isEditing, setIsEditing] = useState(false);
  
  const [formData, setFormData] = useState({
    name: userProfile.name,
    email: userProfile.email,
    phone: userProfile.phone,
    address: userProfile.address,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    updateUserProfile(formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: userProfile.name,
      email: userProfile.email,
      phone: userProfile.phone,
      address: userProfile.address,
    });
    setIsEditing(false);
  };

  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  const handleGetLocation = () => {
    setIsGettingLocation(true);
    setLocationError('');
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await response.json();
          if (data && data.display_name) {
            setFormData(prev => ({ ...prev, address: data.display_name }));
          } else {
            setLocationError('Could not fetch address, please enter manually.');
          }
        } catch (error) {
          setLocationError('Failed to retrieve address details.');
        } finally {
          setIsGettingLocation(false);
        }
      }, () => {
        setLocationError('Location permission denied or unavailable.');
        setIsGettingLocation(false);
      });
    } else {
      setLocationError('Geolocation is not supported by your browser.');
      setIsGettingLocation(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">My Profile</h1>
            <p className="text-slate-600">Manage your personal information and preferences.</p>
          </div>
          {!isEditing && (
            <button
              onClick={() => setIsEditing(true)}
              className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 px-4 py-2 rounded-xl font-bold transition shadow-sm"
            >
              <Edit2 className="w-4 h-4" /> Edit Profile
            </button>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1.5 h-full bg-[#7C3AED]" />

          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-shrink-0 flex justify-center md:justify-start">
              <div className="w-32 h-32 bg-violet-100 rounded-full flex flex-col items-center justify-center text-violet-600 shadow-inner border-4 border-white mb-2">
                <User className="w-12 h-12" />
              </div>
            </div>

            <div className="flex-1 space-y-6">
              
              {isEditing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-slate-50 text-slate-900 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent outline-none transition"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full bg-slate-50 text-slate-900 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-slate-50 text-slate-900 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-sm font-bold text-slate-700">Address</label>
                      <button
                        type="button"
                        onClick={handleGetLocation}
                        disabled={isGettingLocation}
                        className="text-xs font-bold text-violet-600 hover:text-violet-700 flex items-center gap-1 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-lg transition disabled:opacity-50"
                      >
                        {isGettingLocation ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <MapPin className="w-3.5 h-3.5" />}
                        {isGettingLocation ? 'Detecting...' : 'Use Current Location'}
                      </button>
                    </div>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows={2}
                      className="w-full bg-slate-50 text-slate-900 px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#7C3AED] focus:border-transparent outline-none transition resize-none"
                    ></textarea>
                    {locationError && <p className="text-red-500 text-xs mt-1">{locationError}</p>}
                  </div>
                  
                  <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                    <button
                      onClick={handleSave}
                      className="flex-1 bg-[#7C3AED] text-white font-bold py-3 px-4 rounded-xl hover:bg-violet-700 transition flex items-center justify-center gap-2"
                    >
                      <Save className="w-5 h-5" /> Save Changes
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-3 px-4 rounded-xl hover:bg-slate-50 transition flex items-center justify-center gap-2"
                    >
                      <X className="w-5 h-5" /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{userProfile.name}</h2>
                    <div className="text-sm text-slate-500 flex items-center gap-1.5 mt-1">
                      <Calendar className="w-4 h-4" /> Member since {userProfile.joinDate}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-violet-50 text-violet-600 rounded-lg">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Email</div>
                        <div className="text-slate-900 font-medium">{userProfile.email}</div>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-violet-50 text-violet-600 rounded-lg">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Phone</div>
                        <div className="text-slate-900 font-medium">{userProfile.phone}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4 md:col-span-2">
                      <div className="p-2.5 bg-violet-50 text-violet-600 rounded-lg">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-0.5">Address</div>
                        <div className="text-slate-900 font-medium whitespace-pre-wrap">{userProfile.address}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
