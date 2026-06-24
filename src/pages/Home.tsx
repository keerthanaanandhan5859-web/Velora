import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Sparkles, Calendar, CreditCard, Clock, Scissors, ShieldCheck, Heart, UserPlus, Tag } from 'lucide-react';
import { services, professionals } from '../data';
import homeSalonImage from '../assets/images/home_salon_service_1781716451328.jpg';
import { useStore } from '../store/useStore';

export default function Home() {
  const { hasUsedFirstOrderDiscount } = useStore();
  
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-32 min-h-[600px] flex items-center">
        <div className="absolute inset-0 z-0">
          <img src={homeSalonImage} alt="Salon Background" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl text-white"
            >
              {!hasUsedFirstOrderDiscount && (
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/20 text-emerald-300 font-bold text-xs uppercase tracking-widest mb-6 backdrop-blur-md border border-emerald-500/30 mr-3">
                  <Tag className="h-4 w-4" />
                  <span>20% OFF FIRST ORDER</span>
                </div>
              )}
              <h1 className="text-[48px] sm:text-[56px] leading-[1.1] font-extrabold tracking-[-0.03em] mb-6 drop-shadow-md">
                Professional Salon Services <br/>
                <span className="text-violet-300">
                  At Your Doorstep
                </span>
              </h1>
              <p className="text-[18px] text-zinc-200 mb-8 leading-[1.6] max-w-[540px] drop-shadow">
                Experience luxury grooming with GlowUp. Book certified beauty professionals for your entire family. Available in Pune, salon-grade quality.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/booking" className="inline-flex justify-center items-center px-8 py-4 bg-[#7C3AED] text-white rounded-[14px] font-semibold hover:bg-violet-700 transition-all shadow-[0_10px_25px_-5px_rgba(124,58,237,0.4)] text-[16px]">
                  Schedule Appointment
                </Link>
                <Link to="/services" className="inline-flex justify-center items-center px-8 py-4 bg-white/10 text-white backdrop-blur-md rounded-[14px] font-semibold border border-white/30 hover:bg-white/20 transition-all text-[16px]">
                  View Price List
                </Link>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
               {/* Decorative card if needed, or empty to let bg show */}
               <div className="bg-white/10 backdrop-blur-lg p-6 rounded-3xl border border-white/20 shadow-2xl ml-auto max-w-sm">
                 <div className="flex items-center gap-4 mb-4">
                   <div className="w-12 h-12 rounded-full bg-violet-500/20 flex items-center justify-center text-violet-300">
                      <Sparkles className="w-6 h-6" />
                   </div>
                   <div>
                     <div className="text-white font-bold text-lg">Premium Quality</div>
                     <div className="text-zinc-300 text-sm">Top-rated professionals</div>
                   </div>
                 </div>
                 
                 <div className="space-y-3">
                   {[
                     { label: 'Verified Experts', value: '100% Background Checked' },
                     { label: 'Quality Products', value: 'Genuine & Branded' },
                     { label: 'Hygienic Service', value: 'Single-use kits' }
                   ].map((item, i) => (
                     <div key={i} className="bg-black/20 p-4 rounded-2xl border border-white/10">
                       <div className="text-white font-bold">{item.label}</div>
                       <div className="text-zinc-400 text-sm mt-1">{item.value}</div>
                     </div>
                   ))}
                 </div>
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">How GlowUp Works</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Get your favorite salon services at home in four simple steps.</p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-violet-100 -translate-y-1/2 z-0" />
            
            {[
              { icon: Scissors, title: 'Choose Service', desc: 'Select from our wide range of services' },
              { icon: Calendar, title: 'Pick a Time', desc: 'Secure your slot with 2hrs free cancellation' },
              { icon: CreditCard, title: 'Secure Payment', desc: 'Pay safely via our online portal' },
              { icon: Heart, title: 'Enjoy Service', desc: 'Relax and get pampered at home' }
            ].map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative z-10 flex flex-col items-center text-center group"
              >
                <div className="w-20 h-20 bg-white border-4 border-violet-50 rounded-2xl shadow-sm flex items-center justify-center mb-6 group-hover:border-violet-200 transition-colors">
                  <div className="w-12 h-12 bg-violet-100 text-violet-600 rounded-xl flex items-center justify-center">
                    <step.icon className="h-6 w-6" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">{step.title}</h3>
                <p className="text-slate-600 text-sm px-4">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Services */}
      <section className="py-24 bg-slate-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Premium Services</h2>
                <p className="text-slate-600">Curated specifically for your family</p>
              </div>
              <Link to="/services" className="hidden sm:inline-flex text-violet-600 font-medium hover:text-violet-700">
                View all services &rarr;
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.slice(0, 3).map((service) => (
                 <div key={service.id} className="bg-white rounded-[24px] overflow-hidden border border-[#F1F5F9] hover:-translate-y-1.5 hover:shadow-[0_12px_20px_-10px_rgba(0,0,0,0.1)] transition-all duration-300 flex flex-col group">
                    <Link to={`/services/${service.id}`} className="relative h-60 overflow-hidden block">
                      <img src={service.image} alt={service.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" referrerPolicy="no-referrer" />
                      {service.isPremium && (
                        <div className="absolute top-4 right-4 bg-[#1F2937] text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                          <Sparkles className="h-3 w-3 text-[#EC4899]" /> Premium
                        </div>
                      )}
                      <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur text-[#1F2937] text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                         {service.category}
                      </div>
                    </Link>
                    <div className="p-6 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <Link to={`/services/${service.id}`} className="text-[18px] font-bold text-[#1F2937] hover:text-[#7C3AED] transition-colors">{service.name}</Link>
                        <span className="flex items-center text-sm font-bold text-[#F59E0B]">
                          &#9733; {service.rating}
                        </span>
                      </div>
                      <p className="text-[#64748B] text-sm mb-4 line-clamp-2">{service.description}</p>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9] mt-auto">
                        <div>
                          <p className="text-xs text-[#64748B] mb-1 font-medium">{service.duration}</p>
                          <p className="text-[18px] font-extrabold text-[#1F2937]">From ₹{service.price}</p>
                        </div>
                        <Link to={`/booking?service=${service.id}`} className="px-5 py-2.5 bg-[#7C3AED]/10 text-[#7C3AED] font-bold rounded-xl hover:bg-[#7C3AED] hover:text-white transition-colors text-sm">
                          Book Now
                        </Link>
                      </div>
                    </div>
                 </div>
              ))}
            </div>
         </div>
      </section>

      {/* AI Assistant Banner */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-violet-900/20" />
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-pink-500/30 rounded-full blur-3xl opacity-50" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-violet-500/30 rounded-full blur-3xl opacity-50" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <Sparkles className="h-12 w-12 text-pink-400 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-6">Not sure what you need?</h2>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            Try our AI Grooming Assistant. Upload a selfie for instant skin analysis and personalized service recommendations.
          </p>
          <Link to="/ai-grooming" className="inline-flex justify-center items-center px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-500 text-white rounded-2xl font-semibold hover:opacity-90 transition shadow-xl">
            Try AI Assistant
          </Link>
        </div>
      </section>

      {/* Trust & Professionals */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Meet Our Top Professionals</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Vetted, experienced, and highly rated experts coming to your home in Pune.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {professionals.map((pro) => (
              <div key={pro.id} className="bg-slate-50 rounded-3xl p-6 text-center border border-slate-100">
                <div className="w-24 h-24 mx-auto bg-slate-200 rounded-full mb-4 overflow-hidden shadow-inner border-4 border-white">
                  <img src={pro.image} alt={pro.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1 flex items-center justify-center gap-1">
                  {pro.name}
                  {pro.verified && <ShieldCheck className="w-4 h-4 text-green-500" />}
                </h3>
                <p className="text-sm font-medium text-violet-600 mb-4">{pro.experience} Experience</p>
                
                <div className="flex flex-wrap justify-center gap-2 mb-4">
                  {pro.specialization.map(spec => (
                    <span key={spec} className="px-2 py-1 bg-white text-xs rounded border border-slate-200 text-slate-600">
                      {spec}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-center text-amber-500 font-bold items-center text-sm">
                  &#9733; {pro.rating} Customer Rating
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
