
import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-xl text-gray-600">We're here to help you with any questions</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
            <Phone className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Call Us</h3>
            <p className="text-gray-600">(555) 123-4567</p>
            <button
              onClick={() => window.open('tel:+15551234567')}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Call Now
            </button>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
            <Mail className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Email Us</h3>
            <p className="text-gray-600">info@medicare.com</p>
            <button
              onClick={() => window.open('mailto:info@medicare.com')}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Send Email
            </button>
          </div>

          <div className="text-center p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl">
            <MapPin className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Visit Us</h3>
            <p className="text-gray-600">123 Health St, Medical City</p>
            <button
              onClick={() => window.open('https://maps.google.com/?q=123+Health+St+Medical+City')}
              className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
