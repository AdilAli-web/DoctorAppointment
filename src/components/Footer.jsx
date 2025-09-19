
import React from 'react';
import { Heart, Phone, Mail, MapPin } from 'lucide-react';

const Footer = ({ services, handleServiceSelect }) => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold">MediCare+</span>
            </div>
            <p className="text-gray-400">
              Providing exceptional healthcare services with compassion and expertise.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <button
                  onClick={() => handleServiceSelect(services[0])}
                  className="hover:text-white transition-colors duration-200"
                >
                  General Medicine
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleServiceSelect(services[1])}
                  className="hover:text-white transition-colors duration-200"
                >
                  Cardiology
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleServiceSelect(services[2])}
                  className="hover:text-white transition-colors duration-200"
                >
                  Dermatology
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleServiceSelect(services[3])}
                  className="hover:text-white transition-colors duration-200"
                >
                  Pediatrics
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400">
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>info@medicare.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>123 Health St, Medical City</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Hours</h3>
            <div className="space-y-2 text-gray-400">
              <div>Mon - Fri: 8:00 AM - 8:00 PM</div>
              <div>Saturday: 9:00 AM - 6:00 PM</div>
              <div>Sunday: 10:00 AM - 4:00 PM</div>
              <div className="text-red-400">Emergency: 24/7</div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 MediCare+. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
