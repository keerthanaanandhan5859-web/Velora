import React, { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, ShieldCheck, CreditCard, ChevronRight, Clock, MapPin, Loader2 } from 'lucide-react';
import { useStore } from '../store/useStore';
import { services, packages, professionals } from '../data';
import { Booking as BookingType } from '../types';
import { cn } from '../lib/utils';

interface BookingFormData {
  customerName: string;
  phone: string;
  email: string;
  address: string;
  date: string;
  time: string;
  notes: string;
  gender: string;
  professionalId: string;
}

export default function Booking() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const addBooking = useStore(state => state.addBooking);
  const hasUsedFirstOrderDiscount = useStore(state => state.hasUsedFirstOrderDiscount);
  
  const initialServiceId = searchParams.get('service');
  const initialPackageId = searchParams.get('package');

  const [selectedIds, setSelectedIds] = useState<string[]>(() => {
    const ids = [];
    if (initialServiceId) ids.push(initialServiceId);
    if (initialPackageId) ids.push(initialPackageId);
    return ids;
  });

  const availableItems = [
    ...services.map(s => ({ id: s.id, name: s.name, price: s.price, type: 'service' })),
    ...packages.map(p => ({ id: p.id, name: p.name + ' Package', price: p.price, type: 'package' }))
  ];

  const selectedItems = availableItems.filter(item => selectedIds.includes(item.id));
  const baseCost = selectedItems.reduce((acc, curr) => acc + curr.price, 0);

  const discountAmount = hasUsedFirstOrderDiscount ? 0 : baseCost * 0.20;
  const totalCost = baseCost - discountAmount;

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<BookingFormData>({
    defaultValues: {
      professionalId: 'any'
    }
  });
  const selectedProfessionalId = watch('professionalId');
  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Details, 2: Payment, 3: Success
  const [formDataCache, setFormDataCache] = useState<BookingFormData | null>(null);
  const [bookingRef, setBookingRef] = useState('');
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [locationError, setLocationError] = useState('');

  const toggleService = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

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
            setValue('address', data.display_name, { shouldValidate: true });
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

  const submitDetails = (data: BookingFormData) => {
    if (selectedIds.length === 0) {
      alert("Please select at least one service to proceed.");
      return;
    }
    setFormDataCache(data);
    setStep(2);
  };

  const simulatePayment = () => {
    // Simulate Razorpay mock payment success
    const newBooking: BookingType = {
      id: `B-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: formDataCache!.customerName,
      phone: formDataCache!.phone,
      email: formDataCache!.email,
      address: formDataCache!.address,
      serviceId: selectedIds.length > 0 ? selectedIds.join(',') : 'unknown',
      date: formDataCache!.date,
      time: formDataCache!.time,
      status: 'Confirmed',
      professionalId: formDataCache!.professionalId || 'any',
      totalCost: totalCost
    };
    
    addBooking(newBooking);
    setBookingRef(newBooking.id);
    setStep(3);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        
        {/* Progress Tracker */}
        <div className="flex items-center justify-between mb-12 relative">
           <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-slate-200 -z-10 -translate-y-1/2"></div>
           
           {[1, 2, 3].map((s) => (
             <div key={s} className="flex flex-col items-center group bg-slate-50 px-2" >
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-colors",
                  step === s ? "bg-violet-600 text-white shadow-lg shadow-violet-200" 
                  : step > s ? "bg-green-500 text-white" : "bg-slate-200 text-slate-500"
                )}>
                  {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                <span className={cn(
                  "mt-2 text-xs font-bold uppercase tracking-wider",
                  step >= s ? "text-slate-900" : "text-slate-400"
                )}>
                  {s === 1 ? 'Details' : s === 2 ? 'Payment' : 'Complete'}
                </span>
             </div>
           ))}
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8">
           <AnimatePresence mode="wait">
             {step === 1 && (
               <motion.div
                 key="step1"
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: 20 }}
               >
                 <div className="mb-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div className="flex-1">
                        <p className="text-sm font-bold text-slate-500 uppercase mb-3">Selected Services ({selectedItems.length})</p>
                        <div className="space-y-2 mb-4">
                          {selectedItems.length > 0 ? selectedItems.map(item => (
                            <div key={item.id} className="flex justify-between items-center bg-white p-3 rounded-xl border border-slate-200">
                              <span className="font-bold text-slate-800">{item.name}</span>
                              <div className="flex items-center gap-3">
                                <span className="font-bold text-violet-600">₹{item.price}</span>
                                <button type="button" onClick={() => toggleService(item.id)} className="text-slate-400 hover:text-red-500 font-bold text-xl leading-none">&times;</button>
                              </div>
                            </div>
                          )) : (
                            <div className="text-slate-500 italic text-sm py-2">No services selected.</div>
                          )}
                        </div>
                        
                        <div className="mt-4">
                          <select 
                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none font-medium text-slate-700"
                            onChange={(e) => {
                              if (e.target.value) {
                                toggleService(e.target.value);
                                e.target.value = "";
                              }
                            }}
                            defaultValue=""
                          >
                            <option value="" disabled>+ Add another service...</option>
                            {availableItems.filter(i => !selectedIds.includes(i.id)).map(item => (
                              <option key={item.id} value={item.id}>{item.name} - ₹{item.price}</option>
                            ))}
                          </select>
                        </div>

                        {!hasUsedFirstOrderDiscount && (
                          <span className="inline-block mt-4 px-3 py-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold rounded-lg border border-emerald-200">
                            20% First Order Discount Applied
                          </span>
                        )}
                      </div>
                      <div className="md:text-right flex flex-col justify-end min-w-[120px] pt-2 md:pt-0">
                        <p className="text-sm font-bold text-slate-500 uppercase">Total</p>
                        {!hasUsedFirstOrderDiscount && (
                          <p className="text-lg font-bold text-slate-400 line-through">₹{baseCost}</p>
                        )}
                        <p className="text-3xl font-extrabold text-violet-600">₹{totalCost.toFixed(2)}</p>
                      </div>
                    </div>
                 </div>

                 <form onSubmit={handleSubmit(submitDetails)} className="space-y-6">
                   <div className="grid md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2">Customer Name</label>
                       <input 
                         {...register('customerName', { required: 'Name is required' })} 
                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none"
                         placeholder="John Doe"
                       />
                       {errors.customerName && <p className="text-red-500 text-xs mt-1">{errors.customerName.message}</p>}
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                       <input 
                         {...register('phone', { required: 'Phone is required' })} 
                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none"
                         placeholder="+91 98765 43210"
                       />
                     </div>
                   </div>

                   <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                       <input 
                         {...register('email', { required: 'Email is required' })}
                         type="email" 
                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none"
                         placeholder="john@example.com"
                       />
                   </div>

                   <div>
                       <div className="flex justify-between items-center mb-2">
                         <label className="block text-sm font-bold text-slate-700">Service Address</label>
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
                         {...register('address', { required: 'Address is required' })}
                         rows={2}
                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none resize-none"
                         placeholder="Complete residential address in Pune"
                       />
                       {locationError && <p className="text-red-500 text-xs mt-1">{locationError}</p>}
                       {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
                   </div>

                   <div className="grid md:grid-cols-2 gap-6">
                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2">Select Date</label>
                       <input 
                         type="date"
                         {...register('date', { required: 'Date is required' })} 
                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none"
                       />
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-slate-700 mb-2">Preferred Time</label>
                       <input 
                         type="time"
                         {...register('time', { required: 'Time is required' })} 
                         className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none"
                       />
                     </div>
                   </div>

                   <div className="pt-6">
                     <div className="mb-6">
                       <label className="block text-sm font-bold text-slate-700 mb-2">Select Professional (Pune)</label>
                       <div className="relative">
                         <select 
                           {...register('professionalId')} 
                           className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-violet-600 focus:outline-none appearance-none"
                         >
                           <option value="any">Any Available Professional</option>
                           {professionals.map(pro => (
                             <option key={pro.id} value={pro.id}>{pro.name} ({pro.experience}) - ★ {pro.rating}</option>
                           ))}
                         </select>
                         <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                         </div>
                       </div>
                     </div>

                     <button type="submit" className="w-full bg-violet-600 text-white font-bold text-lg py-4 rounded-xl hover:bg-violet-700 transition flex items-center justify-center gap-2">
                       Continue to Payment <ChevronRight className="w-5 h-5" />
                     </button>
                     <p className="text-center text-sm text-green-600 font-medium mt-4 flex items-center justify-center gap-1.5">
                       <Clock className="w-4 h-4" /> Free cancellation up to 2 hours before the service
                     </p>
                   </div>
                 </form>
               </motion.div>
             )}

             {step === 2 && (
               <motion.div
                 key="step2"
                 initial={{ opacity: 0, x: -20 }}
                 animate={{ opacity: 1, x: 0 }}
                 exit={{ opacity: 0, x: 20 }}
                 className="text-center py-8"
               >
                 <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
                   <CreditCard className="w-10 h-10 text-slate-600" />
                 </div>
                 <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Details</h2>
                 <p className="text-slate-600 mb-8">Amount to pay: <strong className="text-xl text-slate-900">₹{totalCost.toFixed(2)}</strong></p>

                 <div className="max-w-sm mx-auto space-y-4">
                   <div className="p-4 bg-yellow-50 border border-yellow-200 text-yellow-800 rounded-xl text-sm text-left flex gap-3">
                     <ShieldCheck className="w-5 h-5 shrink-0" />
                     <p>This is a test environment. Clicking 'Pay Now' will simulate a successful Razorpay transaction.</p>
                   </div>

                   <div className="p-4 bg-green-50 border border-green-200 text-green-800 rounded-xl text-sm text-left flex gap-3">
                     <Clock className="w-5 h-5 shrink-0" />
                     <p>Enjoy free cancellation up to 2 hours before your scheduled appointment time. Hassle-free refunds.</p>
                   </div>

                   <button onClick={simulatePayment} className="w-full bg-slate-900 text-white font-bold py-4 rounded-xl hover:bg-black transition flex items-center justify-center gap-2">
                     Simulate Payment — ₹{totalCost.toFixed(2)}
                   </button>
                   <button onClick={() => setStep(1)} className="w-full text-slate-500 font-medium py-3 rounded-xl hover:bg-slate-50 transition">
                     Back to Details
                   </button>
                 </div>
               </motion.div>
             )}

             {step === 3 && (
               <motion.div
                 key="step3"
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className="text-center py-12"
               >
                 <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                   <CheckCircle2 className="w-12 h-12 text-green-500" />
                 </div>
                 <h2 className="text-3xl font-bold text-slate-900 mb-2">Booking Confirmed!</h2>
                 <p className="text-slate-600 mb-6">Your appointment has been successfully scheduled.</p>
                 
                 <div className="bg-slate-50 p-6 rounded-2xl mx-auto max-w-sm border border-slate-100 mb-8 text-left">
                    <p className="text-sm text-slate-500 tracking-wide uppercase font-bold mb-1">Booking Reference</p>
                    <p className="text-2xl font-mono text-slate-900 font-bold tracking-widest">{bookingRef}</p>
                 </div>

                 <div className="flex justify-center gap-4">
                    <button onClick={() => navigate('/admin')} className="px-6 py-3 bg-violet-100 text-violet-700 font-medium rounded-xl hover:bg-violet-200 transition">
                      View in Dashboard
                    </button>
                    <button onClick={() => navigate('/')} className="px-6 py-3 bg-slate-900 text-white font-medium rounded-xl hover:bg-black transition">
                      Back to Home
                    </button>
                 </div>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
