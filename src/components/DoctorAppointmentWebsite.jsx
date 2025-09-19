
import React, { useState, useEffect } from 'react';
import { Heart, Shield, Users } from 'lucide-react';
import Navigation from './Navigation';
import Hero from './Hero';
import Services from './Services';
import Doctors from './Doctors';
import Contact from './Contact';
import Footer from './Footer';
import MyAppointments from './MyAppointments';
import BookAppointment from './BookAppointment';
import AppointmentConfirmed from './AppointmentConfirmed';

const DoctorAppointmentWebsite = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    doctor: '',
    date: '',
    time: '',
    message: ''
  });
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  const heroSlides = [
    {
      title: "Expert Medical Care",
      subtitle: "Book appointments with certified healthcare professionals",
      bg: "from-blue-600 to-purple-700"
    },
    {
      title: "24/7 Emergency Support",
      subtitle: "Round-the-clock medical assistance when you need it most",
      bg: "from-emerald-600 to-teal-700"
    },
    {
      title: "Specialized Treatment",
      subtitle: "Comprehensive healthcare solutions tailored to your needs",
      bg: "from-rose-600 to-pink-700"
    }
  ];

  const services = [
    {
      id: 1,
      name: "General Medicine",
      description: "Comprehensive primary healthcare and wellness checkups",
      icon: <Heart className="w-8 h-8" />,
      price: "$150",
      duration: "30 min"
    },
    {
      id: 2,
      name: "Cardiology",
      description: "Expert heart care and cardiovascular health monitoring",
      icon: <Heart className="w-8 h-8" />,
      price: "$300",
      duration: "45 min"
    },
    {
      id: 3,
      name: "Dermatology",
      description: "Skin health and cosmetic dermatology treatments",
      icon: <Shield className="w-8 h-8" />,
      price: "$200",
      duration: "30 min"
    },
    {
      id: 4,
      name: "Pediatrics",
      description: "Specialized healthcare for children and adolescents",
      icon: <Users className="w-8 h-8" />,
      price: "$180",
      duration: "40 min"
    }
  ];

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      rating: 4.9,
      reviews: 247,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      experience: "15 years",
      education: "Harvard Medical School"
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "General Physician",
      rating: 4.8,
      reviews: 189,
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
      experience: "12 years",
      education: "Johns Hopkins University"
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Dermatologist",
      rating: 4.9,
      reviews: 312,
      image: "https://images.unsplash.com/photo-1594824671914-a375bb92206c?w=300&h=300&fit=crop&crop=face",
      experience: "10 years",
      education: "Stanford Medical School"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const navigateTo = (page) => {
    setCurrentPage(page);
  };

  const handleViewAppointments = () => {
    setCurrentPage('my-appointments');
  };

  const handleBookNow = () => {
    setCurrentPage('book-appointment');
  };

  const handleServiceSelect = (service) => {
    setSelectedService(service);
    setFormData({ ...formData, service: service.name });
    setCurrentPage('book-appointment');
  };

  const handleDoctorSelect = (doctor) => {
    setFormData({ ...formData, doctor: doctor.name });
    setCurrentPage('book-appointment');
  };

  const handleLearnMore = () => {
    const element = document.getElementById('services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleFormSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.service || !formData.date || !formData.time) {
      alert('Please fill in all required fields');
      return;
    }

    const newAppointment = {
      id: Date.now(),
      ...formData,
      status: 'Confirmed',
      appointmentNumber: `APT${Date.now().toString().slice(-6)}`
    };

    setAppointments([...appointments, newAppointment]);
    setCurrentPage('appointment-confirmed');
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleCancelAppointment = (appointment) => {
    setSelectedAppointment(appointment);
    setShowCancelModal(true);
  };

  const confirmCancelAppointment = () => {
    if (selectedAppointment) {
      setAppointments(appointments.map(apt =>
        apt.id === selectedAppointment.id
          ? {
            ...apt,
            status: 'Cancelled',
            cancelReason: cancelReason,
            cancelledDate: new Date().toISOString().split('T')[0]
          }
          : apt
      ));
      setShowCancelModal(false);
      setCancelReason('');
      setSelectedAppointment(null);
    }
  };

  const handleReactivateAppointment = (appointmentId) => {
    if (window.confirm('Are you sure you want to reactivate this appointment?')) {
      setAppointments(appointments.map(apt =>
        apt.id === appointmentId
          ? {
            ...apt,
            status: 'Confirmed',
            cancelReason: undefined,
            cancelledDate: undefined
          }
          : apt
      ));
    }
  };

  const filteredAndSortedAppointments = () => {
    let filtered = appointments;

    // Filter by status
    if (filterStatus !== 'all') {
      filtered = appointments.filter(apt => apt.status.toLowerCase() === filterStatus);
    }

    // Sort appointments
    return filtered.sort((a, b) => {
      switch (sortBy) {
        case 'date':
          return new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time);
        case 'service':
          return a.service.localeCompare(b.service);
        case 'status':
          return a.status.localeCompare(b.status);
        default:
          return 0;
      }
    });
  };

  const handleRescheduleAppointment = (appointment) => {
    setFormData({
      name: appointment.name,
      email: appointment.email,
      phone: appointment.phone,
      service: appointment.service,
      doctor: appointment.doctor || '',
      date: '',
      time: '',
      message: appointment.message || ''
    });
    setCurrentPage('book-appointment');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed':
        return 'bg-green-100 text-green-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-800';
      case 'Completed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (currentPage === 'my-appointments') {
    return <MyAppointments
      appointments={appointments}
      navigateTo={navigateTo}
      handleBookNow={handleBookNow}
      filterStatus={filterStatus}
      setFilterStatus={setFilterStatus}
      sortBy={sortBy}
      setSortBy={setSortBy}
      filteredAndSortedAppointments={filteredAndSortedAppointments}
      getStatusColor={getStatusColor}
      handleRescheduleAppointment={handleRescheduleAppointment}
      handleCancelAppointment={handleCancelAppointment}
      handleReactivateAppointment={handleReactivateAppointment}
      setSelectedAppointment={setSelectedAppointment}
      showCancelModal={showCancelModal}
      setShowCancelModal={setShowCancelModal}
      cancelReason={cancelReason}
      setCancelReason={setCancelReason}
      confirmCancelAppointment={confirmCancelAppointment}
      selectedAppointment={selectedAppointment}
    />;
  }

  if (currentPage === 'book-appointment') {
    return <BookAppointment
      navigateTo={navigateTo}
      formData={formData}
      handleInputChange={handleInputChange}
      handleFormSubmit={handleFormSubmit}
      services={services}
      doctors={doctors}
    />;
  }

  if (currentPage === 'appointment-confirmed') {
    return <AppointmentConfirmed
      appointments={appointments}
      setCurrentPage={setCurrentPage}
      setFormData={setFormData}
      handleBookNow={handleBookNow}
    />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation
        navigateTo={navigateTo}
        handleBookNow={handleBookNow}
        handleViewAppointments={handleViewAppointments}
      />
      <Hero
        heroSlides={heroSlides}
        currentSlide={currentSlide}
        setCurrentSlide={setCurrentSlide}
        handleBookNow={handleBookNow}
        handleLearnMore={handleLearnMore}
      />
      <Services
        services={services}
        selectedService={selectedService}
        handleServiceSelect={handleServiceSelect}
      />
      <Doctors
        doctors={doctors}
        handleDoctorSelect={handleDoctorSelect}
      />
      <Contact />
      <Footer services={services} handleServiceSelect={handleServiceSelect} />

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
        }
        
        .animation-delay-300 {
          animation-delay: 0.3s;
          opacity: 0;
        }
        
        .animation-delay-600 {
          animation-delay: 0.6s;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}

export default DoctorAppointmentWebsite;
