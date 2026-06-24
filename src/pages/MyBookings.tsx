import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin, Search } from 'lucide-react';
import { useStore } from '../store/useStore';
import { services, packages, professionals } from '../data';
import { Link } from 'react-router-dom';

export default function MyBookings() {
  const bookings = useStore(state => state.bookings);
  const activeBookings = bookings.filter(b => b.status !== 'Cancelled');
  const updateBookingStatus = useStore(state => state.updateBookingStatus);
  const cancelAllBookings = useStore(state => state.cancelAllBookings);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [isCancellingAll, setIsCancellingAll] = useState(false);

  const getServiceName = (idString: string) => {
    return idString.split(',').map(id => {
      const service = services.find(s => s.id === id);
      if (service) return service.name;
      const pkg = packages.find(p => p.id === id);
      if (pkg) return pkg.name + ' Package';
      return 'Unknown Service';
    }).join(', ');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Confirmed': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'Cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getProfessionalName = (proId?: string) => {
    if (!proId || proId === 'any') return 'Any Professional';
    const pro = professionals.find(p => p.id === proId);
    return pro ? pro.name : 'Unknown Professional';
  };

  const hasActiveBookings = bookings.some(b => b.status === 'Pending' || b.status === 'Confirmed');

  return (
    <div className="min-h-[calc(100vh-72px)] bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">My Bookings</h1>
            <p className="text-slate-600">View and manage all your salon appointments.</p>
          </div>
          <div className="flex gap-3">
            {hasActiveBookings && (
              <button 
                onClick={() => {
                  if (window.confirm('Are you sure you want to cancel all active bookings?')) {
                    setIsCancellingAll(true);
                    setTimeout(() => {
                      cancelAllBookings();
                      setIsCancellingAll(false);
                    }, 800);
                  }
                }}
                disabled={isCancellingAll}
                className="bg-white border border-red-200 text-red-600 hover:bg-red-50 px-6 py-3 rounded-xl font-bold transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isCancellingAll ? 'Cancelling...' : 'Cancel All'}
              </button>
            )}
            <Link to="/booking" className="bg-[#7C3AED] hover:opacity-90 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              New Appointment
            </Link>
          </div>
        </div>

        {activeBookings.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 shadow-sm">
            <div className="w-20 h-20 bg-violet-100 text-violet-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">No bookings found</h3>
            <p className="text-slate-500 mb-6">You haven't scheduled any appointments yet.</p>
            <Link to="/services" className="inline-block px-6 py-3 bg-[#7C3AED] text-white rounded-xl font-bold hover:opacity-90 transition shadow-lg">
              Explore Services
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {activeBookings.map((booking, index) => (
              <motion.div
                key={booking.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row gap-6 justify-between items-start md:items-center relative overflow-hidden group hover:shadow-md transition-shadow"
              >
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#7C3AED]/20 group-hover:bg-[#7C3AED] transition-colors" />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-sm font-bold text-slate-500">#{booking.id}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(booking.status)}`}>
                      {booking.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 truncate">
                    {getServiceName(booking.serviceId)}
                  </h3>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-slate-600 mt-2">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-violet-500" />
                      {booking.date}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-violet-500" />
                      {booking.time}
                    </div>
                    <div className="flex items-center gap-1.5 truncate max-w-full">
                      <MapPin className="w-4 h-4 text-violet-500 shrink-0" />
                      <span className="truncate">{booking.address}</span>
                    </div>
                  </div>
                  <div className="mt-3 inline-flex items-center px-3 py-1 bg-violet-50 text-violet-700 text-xs font-bold rounded-lg border border-violet-100">
                    Professional: {getProfessionalName(booking.professionalId)}
                  </div>
                </div>

                <div className="flex flex-col items-start md:items-end gap-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t border-slate-100 md:border-0">
                  <div className="text-2xl font-extrabold text-slate-900">
                    ₹{booking.totalCost}
                  </div>
                  {booking.status === 'Pending' || booking.status === 'Confirmed' ? (
                    <div className="flex flex-col sm:flex-row gap-2">
                       <button 
                        onClick={() => {
                          if (window.confirm('Simulate completing this appointment?')) {
                             updateBookingStatus(booking.id, 'Completed');
                          }
                        }}
                        className="text-sm text-emerald-600 font-bold hover:text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-lg transition"
                      >
                        Complete Session
                      </button>
                      <button 
                        onClick={() => {
                          if (window.confirm('Are you sure you want to cancel this booking? Free cancellation is available up to 2 hours before the service.')) {
                            setCancellingId(booking.id);
                            setTimeout(() => {
                              updateBookingStatus(booking.id, 'Cancelled');
                              setCancellingId(null);
                            }, 800);
                          }
                        }}
                        disabled={cancellingId === booking.id}
                        className="text-sm text-red-600 font-bold hover:text-red-700 bg-red-50 hover:bg-red-100 px-4 py-2 rounded-lg transition disabled:opacity-50"
                      >
                        {cancellingId === booking.id ? 'Cancelling...' : 'Cancel'}
                      </button>
                    </div>
                  ) : null}
                  {booking.status === 'Completed' && (
                     <Link to={`/services/${booking.serviceId}`} className="text-sm text-violet-600 font-bold hover:text-violet-700 bg-violet-50 hover:bg-violet-100 px-4 py-2 rounded-lg transition">
                        Leave a Review
                     </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
