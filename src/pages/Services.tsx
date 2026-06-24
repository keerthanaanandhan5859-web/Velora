import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Search, SlidersHorizontal } from 'lucide-react';
import { services, packages } from '../data';
import { ServiceCategory } from '../types';
import { cn } from '../lib/utils';

export default function Services() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'All' | 'Packages'>('All');
  
  const categories: (ServiceCategory | 'All' | 'Packages')[] = ['All', 'Women', 'Men', 'Children', 'Senior Citizens', 'Packages'];

  // If there's a search query, force 'All' category so all matches show, unless they specifically choose packages.
  useEffect(() => {
    if (searchQuery && activeCategory !== 'Packages') {
      setActiveCategory('All');
    }
  }, [searchQuery]);

  const filteredServices = services.filter(s => {
    const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          s.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          s.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const filteredPackages = packages.filter(pkg => {
    const matchesSearch = pkg.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pkg.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Services & Packages</h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Premium salon and grooming services tailored for every member of your family, delivered at your doorstep.
          </p>
        </div>

        {/* Categories / Search Status */}
        {searchQuery && (
          <div className="flex items-center justify-center gap-2 mb-8 text-slate-600">
            <span>Showing results for: <strong>"{searchQuery}"</strong></span>
            <button 
              onClick={() => {
                const newParams = new URLSearchParams(searchParams);
                newParams.delete('search');
                setSearchParams(newParams);
              }}
              className="ml-2 text-violet-600 hover:text-violet-800 underline text-sm"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Category Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-6 py-2.5 rounded-full text-sm font-medium transition-all shadow-sm",
                activeCategory === cat 
                  ? "bg-slate-900 text-white shadow-slate-900/20" 
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Packages View */}
        {activeCategory === 'Packages' ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid md:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredPackages.length > 0 ? filteredPackages.map((pkg) => (
                <div key={pkg.id} className={cn(
                "rounded-3xl p-8 relative overflow-hidden",
                pkg.type === 'Luxury' ? "bg-slate-900 text-white" : "bg-white border border-slate-200"
              )}>
                {pkg.type === 'Premium' && (
                  <div className="absolute top-0 right-0 bg-violet-600 text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl">
                    Most Popular
                  </div>
                )}
                {pkg.type === 'Luxury' && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-pink-500 to-amber-500 text-white text-xs font-bold px-4 py-1.5 rounded-bl-2xl flex items-center gap-1">
                    <Sparkles className="h-3 w-3" /> Royal Care
                  </div>
                )}
                <h3 className={cn("text-2xl font-bold mb-2", pkg.type === 'Luxury' ? "text-white" : "text-slate-900")}>
                  {pkg.name}
                </h3>
                <p className={cn("text-sm mb-6", pkg.type === 'Luxury' ? "text-slate-300" : "text-slate-500")}>
                  {pkg.description}
                </p>
                <div className="mb-8">
                  <span className="text-4xl font-extrabold">₹{pkg.price}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                       <span className={cn("mt-1 flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs", pkg.type === 'Luxury' ? "bg-white/20" : "bg-violet-100 text-violet-700")}>
                         &#10003;
                       </span>
                       <span className={cn("text-sm", pkg.type === 'Luxury' ? "text-slate-200" : "text-slate-700")}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link to={`/booking?package=${pkg.id}`} className={cn(
                  "block w-full py-4 text-center rounded-xl font-bold transition-all",
                  pkg.type === 'Luxury' ? "bg-white text-slate-900 hover:bg-slate-100" : "bg-violet-600 text-white hover:bg-violet-700"
                )}>
                  Select {pkg.name}
                </Link>
              </div>
              )) : (
                <div className="col-span-full py-12 text-center text-slate-500">
                  No packages found matching your search.
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Services View */
          <motion.div layout className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            <AnimatePresence mode='popLayout'>
              {filteredServices.length > 0 ? filteredServices.map(service => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={service.id}
                  className="bg-white rounded-[24px] overflow-hidden border border-[#F1F5F9] hover:-translate-y-1.5 hover:shadow-[0_12px_20px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 flex flex-col group"
                >
                  <Link to={`/services/${service.id}`} className="block h-48 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-[#7C3AED]">
                    <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" referrerPolicy="no-referrer" />
                    {service.isPremium && (
                      <div className="absolute top-3 right-3 bg-[#1F2937] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <Sparkles className="h-3 w-3 text-[#EC4899]" /> Premium
                      </div>
                    )}
                  </Link>
                  <div className="p-5 flex flex-col flex-grow">
                    <div className="text-xs text-[#7C3AED] font-bold mb-2 uppercase tracking-wide">
                      {service.category}
                    </div>
                    <Link to={`/services/${service.id}`} className="text-[18px] font-bold text-[#1F2937] hover:text-[#7C3AED] transition-colors mb-2 leading-tight block focus:outline-none">{service.name}</Link>
                    <p className="text-[#64748B] text-sm mb-4 line-clamp-2 flex-grow">{service.description}</p>
                    
                    <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9] mt-auto">
                      <div>
                        <div className="text-xl font-extrabold text-[#1F2937]">₹{service.price}</div>
                        <div className="text-xs text-[#64748B] font-medium">{service.duration}</div>
                      </div>
                      <Link to={`/booking?service=${service.id}`} className="px-5 py-2.5 bg-[#7C3AED]/10 text-[#7C3AED] font-bold rounded-xl hover:bg-[#7C3AED] hover:text-white transition-colors text-sm">
                        Book Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )) : (
                <div className="col-span-full py-12 text-center text-slate-500">
                  No services found matching your search.
                </div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
