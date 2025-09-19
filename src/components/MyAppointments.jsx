

import React from 'react';
import { Calendar, Clock, User, Phone, Mail, MapPin, Star, Heart, Shield, Users, CheckCircle, FileText, Edit3, Trash2, Eye } from 'lucide-react';

const MyAppointments = ({
  appointments,
  navigateTo,
  handleBookNow,
  filterStatus,
  setFilterStatus,
  sortBy,
  setSortBy,
  filteredAndSortedAppointments,
  getStatusColor,
  handleRescheduleAppointment,
  handleCancelAppointment,
  handleReactivateAppointment,
  setSelectedAppointment,
  showCancelModal,
  setShowCancelModal,
  cancelReason,
  setCancelReason,
  confirmCancelAppointment,
  selectedAppointment
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-2 rounded-lg">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">MediCare+</span>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => navigateTo('home')}
                className="text-gray-700 hover:text-blue-600 transition-colors duration-200"
              >
                Back to Home
              </button>
              <button
                onClick={handleBookNow}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
              >
                Book New
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-8">
            <FileText className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <h1 className="text-4xl font-bold text-gray-900">My Appointments</h1>
              <p className="text-gray-600 mt-2">Manage all your scheduled appointments</p>
            </div>
          </div>

          {appointments.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="w-24 h-24 text-gray-300 mx-auto mb-6" />
              <h3 className="text-2xl font-semibold text-gray-600 mb-4">No Appointments Yet</h3>
              <p className="text-gray-500 mb-8">You haven't booked any appointments. Start by scheduling your first consultation.</p>
              <button
                onClick={handleBookNow}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
              >
                Book Your First Appointment
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Filter and Sort Controls */}
              <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                    <div className="flex items-center space-x-2">
                      <label className="text-sm font-medium text-gray-700">Filter by Status:</label>
                      <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                      >
                        <option value="all">All Status</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <label className="text-sm font-medium text-gray-700">Sort by:</label>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                      >
                        <option value="date">Date & Time</option>
                        <option value="service">Service</option>
                        <option value="status">Status</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <p className="text-sm text-gray-600">
                      Showing {filteredAndSortedAppointments().length} of {appointments.length} appointments
                    </p>
                    <div className="flex space-x-2">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-1"></div>
                        Confirmed
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                        <div className="w-2 h-2 bg-yellow-400 rounded-full mr-1"></div>
                        Pending
                      </span>
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        <div className="w-2 h-2 bg-red-400 rounded-full mr-1"></div>
                        Cancelled
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-6">
                {filteredAndSortedAppointments().map((appointment) => {
                  const isUpcoming = new Date(appointment.date + ' ' + appointment.time) > new Date();
                  const isPast = new Date(appointment.date + ' ' + appointment.time) < new Date();

                  return (
                    <div key={appointment.id} className={`bg-white rounded-2xl shadow-lg border overflow-hidden hover:shadow-xl transition-all duration-300 ${appointment.status === 'Cancelled' ? 'border-red-200 bg-red-50' :
                      isPast ? 'border-gray-200 bg-gray-50' : 'border-gray-100'
                      }`}>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${appointment.status === 'Cancelled' ? 'bg-red-500' :
                              isPast ? 'bg-gray-500' : 'bg-gradient-to-r from-blue-600 to-purple-600'
                              }`}>
                              <Heart className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900">{appointment.service}</h3>
                              <div className="flex items-center space-x-2">
                                <p className="text-gray-500">#{appointment.appointmentNumber}</p>
                                {isPast && appointment.status !== 'Cancelled' && (
                                  <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">Past</span>
                                )}
                                {isUpcoming && appointment.status === 'Confirmed' && (
                                  <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">Upcoming</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                          <div className="flex items-center space-x-2">
                            <User className="w-4 h-4 text-gray-400" />
                            <div>
                              <p className="text-xs text-gray-500">Patient</p>
                              <p className="font-medium">{appointment.name}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <div>
                              <p className="text-xs text-gray-500">Date</p>
                              <p className="font-medium">{appointment.date}</p>
                            </div>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Clock className="w-4 h-4 text-gray-400" />
                            <div>
                              <p className="text-xs text-gray-500">Time</p>
                              <p className="font-medium">{appointment.time}</p>
                            </div>
                          </div>

                          {appointment.doctor && (
                            <div className="flex items-center space-x-2">
                              <User className="w-4 h-4 text-gray-400" />
                              <div>
                                <p className="text-xs text-gray-500">Doctor</p>
                                <p className="font-medium">{appointment.doctor}</p>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                          <div className="flex items-center space-x-2">
                            <Mail className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600">{appointment.email}</span>
                          </div>

                          <div className="flex items-center space-x-2">
                            <Phone className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600">{appointment.phone}</span>
                          </div>
                        </div>

                        {appointment.message && (
                          <div className="mb-6">
                            <p className="text-sm text-gray-500 mb-2">Additional Notes:</p>
                            <div className="bg-gray-50 p-3 rounded-lg">
                              <p className="text-gray-700 text-sm">{appointment.message}</p>
                            </div>
                          </div>
                        )}

                        {appointment.cancelReason && (
                          <div className="mb-6">
                            <p className="text-sm text-red-500 mb-2">Cancellation Reason:</p>
                            <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                              <p className="text-red-700 text-sm">{appointment.cancelReason}</p>
                              <p className="text-red-500 text-xs mt-1">Cancelled on: {appointment.cancelledDate}</p>
                            </div>
                          </div>
                        )}

                        <div className="flex flex-wrap gap-3">
                          {appointment.status === 'Confirmed' && isUpcoming && (
                            <>
                              <button
                                onClick={() => handleRescheduleAppointment(appointment)}
                                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors duration-200"
                              >
                                <Edit3 className="w-4 h-4" />
                                <span>Reschedule</span>
                              </button>
                              <button
                                onClick={() => handleCancelAppointment(appointment)}
                                className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200"
                              >
                                <Trash2 className="w-4 h-4" />
                                <span>Cancel</span>
                              </button>
                            </>
                          )}

                          {appointment.status === 'Cancelled' && isUpcoming && (
                            <button
                              onClick={() => handleReactivateAppointment(appointment.id)}
                              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors duration-200"
                            >
                              <CheckCircle className="w-4 h-4" />
                              <span>Reactivate</span>
                            </button>
                          )}

                          <button
                            onClick={() => {
                              setSelectedAppointment(appointment);
                              // You can add a detailed view modal here
                              alert(`Appointment Details:\n\nService: ${appointment.service}\nDate: ${appointment.date}\nTime: ${appointment.time}\nDoctor: ${appointment.doctor || 'Not specified'}\nStatus: ${appointment.status}\nAppointment #: ${appointment.appointmentNumber}`);
                            }}
                            className="flex items-center space-x-2 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                          >
                            <Eye className="w-4 h-4" />
                            <span>View Details</span>
                          </button>

                          {appointment.status === 'Confirmed' && isUpcoming && (
                            <button
                              onClick={() => window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${appointment.service}&dates=${appointment.date.replace(/-/g, '')}T${appointment.time.replace(':', '')}00/${appointment.date.replace(/-/g, '')}T${appointment.time.replace(':', '')}00&details=Appointment with ${appointment.doctor || 'MediCare+'} for ${appointment.service}`)}
                              className="flex items-center space-x-2 border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors duration-200"
                            >
                              <Calendar className="w-4 h-4" />
                              <span>Add to Calendar</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Cancel Appointment Modal */}
          {showCancelModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl max-w-md w-full p-6">
                <div className="flex items-center mb-4">
                  <div className="bg-red-100 p-3 rounded-full mr-4">
                    <Trash2 className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">Cancel Appointment</h3>
                    <p className="text-gray-600 text-sm">#{selectedAppointment?.appointmentNumber}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-gray-700 mb-2">Are you sure you want to cancel this appointment?</p>
                  <div className="bg-gray-50 p-3 rounded-lg text-sm">
                    <p><strong>Service:</strong> {selectedAppointment?.service}</p>
                    <p><strong>Date:</strong> {selectedAppointment?.date}</p>
                    <p><strong>Time:</strong> {selectedAppointment?.time}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for cancellation (optional):
                  </label>
                  <textarea
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-200 focus:border-red-500"
                    rows="3"
                    placeholder="Please tell us why you're cancelling..."
                  />
                </div>

                <div className="flex space-x-3">
                  <button
                    onClick={() => {
                      setShowCancelModal(false);
                      setCancelReason('');
                      setSelectedAppointment(null);
                    }}
                    className="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                  >
                    Keep Appointment
                  </button>
                  <button
                    onClick={confirmCancelAppointment}
                    className="flex-1 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors duration-200"
                  >
                    Cancel Appointment
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyAppointments;
