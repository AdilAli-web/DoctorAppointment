
import React from 'react';
import { Heart } from 'lucide-react';

const Navigation = ({ navigateTo, handleBookNow, handleViewAppointments }) => {
  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">MediCare+</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">Home</a>
            <a href="#services" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">Services</a>
            <a href="#doctors" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">Doctors</a>
            <button
              onClick={handleViewAppointments}
              className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
            >
              My Appointments
            </button>
            <a href="#contact" className="text-gray-700 hover:text-blue-600 transition-colors duration-200">Contact</a>
          </div>
          <button
            onClick={handleBookNow}
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
          >
            Book Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
