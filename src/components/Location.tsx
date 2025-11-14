import React from 'react';
import { MapPin, Clock, Phone, Car, Wifi, Dumbbell, Users, Shield } from 'lucide-react';

const Location = () => {
  const facilities = [
    { icon: Dumbbell, name: 'Weight Training', description: 'State-of-the-art equipment' },
    { icon: Users, name: 'Group Classes', description: 'Yoga, Pilates, HIIT & more' },
    { icon: Shield, name: 'Sanitized', description: 'Cleaned every hour' },
    { icon: Car, name: 'Free Parking', description: 'Convenient parking space' },
    { icon: Wifi, name: 'Free WiFi', description: 'Stay connected' },
    { icon: Clock, name: '24/7 Access', description: 'For Premium & Elite members' },
  ];

  const hours = [
    { day: 'Monday - Friday', time: '5:00 AM - 11:00 PM' },
    { day: 'Saturday', time: '6:00 AM - 10:00 PM' },
    { day: 'Sunday', time: '7:00 AM - 9:00 PM'} 
  ];

  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Visit Our <span className="text-orange-500">Location</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Located in the heart of the city with easy access and all the amenities you need for a complete workout experience.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="bg-gradient-to-br from-blue-900 to-blue-700 rounded-2xl p-8 text-white mb-8">
              <h3 className="text-2xl font-bold mb-6">FitZone Gym</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-gray-200"> coimbatore, Tamilnadu</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-orange-500" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-gray-200">9342886507</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Opening Hours</h3>
              <div className="space-y-3">
                {hours.map((schedule, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-gray-700 font-medium">{schedule.day}</span>
                    <span className="text-gray-900 font-semibold">{schedule.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-gray-100 rounded-2xl p-2 mb-8">
              <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white text-center">
                <MapPin className="h-12 w-12 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Interactive Map</h3>
                <p className="text-orange-100">Click to view in Google Maps</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {facilities.map((facility, index) => {
                const Icon = facility.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow duration-300"
                  >
                    <Icon className="h-8 w-8 text-blue-600 mb-3" />
                    <h4 className="font-semibold text-gray-900 mb-1">{facility.name}</h4>
                    <p className="text-sm text-gray-600">{facility.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;