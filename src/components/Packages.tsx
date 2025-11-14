import React, { useState } from 'react';
import { Check, Star, Crown, Zap } from 'lucide-react';

interface Package {
  id: string;
  name: string;
  price: number;
  duration: string;
  description: string;
  features: string[];
  popular: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

const Packages = () => {
  const [selectedPackage, setSelectedPackage] = useState<string | null>(null);

  const packages: Package[] = [
    {
      id: 'basic',
      name: 'Basic',
      price: 29,
      duration: 'month',
      description: 'Perfect for beginners starting their fitness journey',
      features: [
        'Access to gym equipment',
        'Basic fitness assessment',
        'Locker room access',
        'Mobile app access',
        'Community support'
      ],
      popular: false,
      icon: Zap
    },
    {
      id: 'premium',
      name: 'Premium',
      price: 59,
      duration: 'month',
      description: 'Most popular choice for serious fitness enthusiasts',
      features: [
        'All Basic features',
        'Personal training session (2/month)',
        'Group classes access',
        'Nutrition consultation',
        'Progress tracking',
        'Guest passes (2/month)'
      ],
      popular: true,
      icon: Star
    },
    {
      id: 'elite',
      name: 'standard',
      price: 99,
      duration: 'month',
      description: 'Ultimate package for maximum results and luxury experience',
      features: [
        'All Premium features',
        'Unlimited personal training',
        'VIP locker room access',
        'Massage therapy (2/month)',
        'Meal prep service',
        'Priority booking',
        'Exclusive events access'
      ],
      popular: false,
      icon: Crown
    }
  ];

  const handleBooking = (packageId: string) => {
    setSelectedPackage(packageId);
    // Here you would typically integrate with a booking system
    alert(`Booking ${packages.find(p => p.id === packageId)?.name} package!`);
  };

  return (
    <section id="packages" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your <span className="text-orange-500">Package</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the perfect membership plan that fits your fitness goals and lifestyle. All packages include access to our state-of-the-art facilities.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg) => {
            const Icon = pkg.icon;
            return (
              <div
                key={pkg.id}
                className={`relative bg-white rounded-2xl shadow-xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                  pkg.popular ? 'border-2 border-orange-500' : 'border border-gray-200'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 left-0 right-0 bg-orange-500 text-white text-center py-2 text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                
                <div className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <Icon className={`h-8 w-8 ${pkg.popular ? 'text-orange-500' : 'text-blue-600'}`} />
                    {pkg.popular && <Star className="h-6 w-6 text-orange-500 fill-current" />}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{pkg.name}</h3>
                  <p className="text-gray-600 mb-6">{pkg.description}</p>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold text-gray-900">${pkg.price}</span>
                    <span className="text-gray-600">/{pkg.duration}</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3">
                        <Check className="h-5 w-5 text-green-500 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button
                    onClick={() => handleBooking(pkg.id)}
                    className={`w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300 ${
                      pkg.popular
                        ? 'bg-orange-500 hover:bg-orange-600 text-white'
                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                    }`}
                  >
                    Book Now
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Packages;