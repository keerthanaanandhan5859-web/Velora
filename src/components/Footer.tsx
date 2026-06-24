import { Link } from 'react-router-dom';
import { Scissors, MapPin, Phone, Mail, Instagram, Twitter, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 setext-slate-200 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2 text-white">
               <div className="bg-violet-600 p-2 rounded-xl">
                 <Scissors className="h-6 w-6" />
               </div>
               <span className="text-2xl font-bold">GlowUp</span>
            </Link>
            <p className="text-sm">
              Premium doorstep salon & grooming services for everyone in the family.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-pink-500 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-violet-400 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-blue-500 transition-colors"><Facebook className="h-5 w-5" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/services" className="hover:text-pink-400 transition-colors">Women's Salon</Link></li>
              <li><Link to="/services" className="hover:text-pink-400 transition-colors">Men's Grooming</Link></li>
              <li><Link to="/services" className="hover:text-pink-400 transition-colors">Kids Haircuts</Link></li>
              <li><Link to="/services" className="hover:text-pink-400 transition-colors">Senior Citizen Care</Link></li>
              <li><Link to="/services" className="hover:text-pink-400 transition-colors">Bridal & Events</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-pink-400 transition-colors">About Us</Link></li>
              <li><Link to="/" className="hover:text-pink-400 transition-colors">Professionals</Link></li>
              <li><Link to="/ai-grooming" className="hover:text-pink-400 transition-colors">AI Analysis</Link></li>
              <li><Link to="/" className="hover:text-pink-400 transition-colors">Rewards</Link></li>
              <li><Link to="/" className="hover:text-pink-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-violet-400 shrink-0" />
                <span>123 Innovation Drive, Tech Park, Pune 411001</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-violet-400 shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-violet-400 shrink-0" />
                <span>hello@glowup.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} GlowUp App. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
