import React from 'react';
import { Dumbbell, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Dumbbell className="h-8 w-8 text-orange-500" />
              <span className="text-2xl font-bold">FitZone</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Transform your body and mind at FitZone. We're committed to helping you achieve your fitness goals with state-of-the-art equipment, expert trainers, and a supportive community.
            </p>
            <div className="flex gap-4">
              <div className="bg-gray-800 rounded-lg p-3 hover:bg-gray-700 transition-colors cursor-pointer">
                <div className="h-5 w-5 bg-orange-500 rounded-sm"></div>
              </div>
              <div className="bg-gray-800 rounded-lg p-3 hover:bg-gray-700 transition-colors cursor-pointer">
                <div className="h-5 w-5 bg-orange-500 rounded-sm"></div>
              </div>
              <div className="bg-gray-800 rounded-lg p-3 hover:bg-gray-700 transition-colors cursor-pointer">
                <div className="h-5 w-5 bg-orange-500 rounded-sm"></div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" className="hover:text-orange-500 transition-colors">Home</a></li>
              <li><a href="#packages" className="hover:text-orange-500 transition-colors">Packages</a></li>
              <li><a href="#location" className="hover:text-orange-500 transition-colors">Location</a></li>
              <li><a href="#contact" className="hover:text-orange-500 transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Personal Training</li>
              <li>Group Classes</li>
              <li>Nutrition Coaching</li>
              <li>24/7 AC Room Access</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            © {currentYear} FitZone. Made with <Heart className="h-4 w-4 text-red-500" /> for fitness enthusiasts.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;