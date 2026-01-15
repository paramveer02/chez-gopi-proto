
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Users, Clock, Phone, Mail, User } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const timeSlots = {
  lunch: ['12:00', '12:30', '13:00', '13:30'],
  dinner: ['19:00', '19:30', '20:00', '20:30', '21:00', '21:30']
};

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSubmitted(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      onClose();
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        notes: ''
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-brand-dark/80 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-4 sm:inset-8 md:inset-16 lg:left-1/4 lg:right-1/4 xl:left-1/3 xl:right-1/3 bg-brand-cream rounded-[40px] z-50 overflow-hidden shadow-2xl max-h-[90vh]"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 bg-brand-gold px-6 sm:px-8 md:px-12 py-6 sm:py-8 flex justify-between items-center border-b-4 border-brand-red">
              <div className="flex items-center gap-4">
                <Calendar className="text-brand-red" size={32} />
                <div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark uppercase tracking-tighter">Réserver</h2>
                  <p className="text-brand-red text-xs sm:text-sm font-bold uppercase tracking-widest mt-1">Une Table</p>
                </div>
              </div>
              <motion.button
                onClick={onClose}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-brand-red flex items-center justify-center text-white hover:bg-brand-dark transition-colors duration-300"
              >
                <X size={24} strokeWidth={3} />
              </motion.button>
            </div>

            {/* Content */}
            <div className="overflow-y-auto h-[calc(100%-120px)] sm:h-[calc(100%-136px)] px-6 sm:px-8 md:px-12 py-8 sm:py-12">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-brand-dark mb-3">
                      <User size={18} className="text-brand-red" />
                      Nom Complet *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 rounded-[20px] bg-white border-2 border-brand-red/10 focus:border-brand-gold focus:outline-none transition-all duration-300 text-brand-dark font-semibold"
                      placeholder="Votre nom"
                    />
                  </motion.div>

                  {/* Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-brand-dark mb-3">
                        <Mail size={18} className="text-brand-red" />
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-4 rounded-[20px] bg-white border-2 border-brand-red/10 focus:border-brand-gold focus:outline-none transition-all duration-300 text-brand-dark font-semibold"
                        placeholder="votre@email.com"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-brand-dark mb-3">
                        <Phone size={18} className="text-brand-red" />
                        Téléphone *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-4 rounded-[20px] bg-white border-2 border-brand-red/10 focus:border-brand-gold focus:outline-none transition-all duration-300 text-brand-dark font-semibold"
                        placeholder="06 12 34 56 78"
                      />
                    </motion.div>
                  </div>

                  {/* Date & Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-brand-dark mb-3">
                        <Calendar size={18} className="text-brand-red" />
                        Date *
                      </label>
                      <input
                        type="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-6 py-4 rounded-[20px] bg-white border-2 border-brand-red/10 focus:border-brand-gold focus:outline-none transition-all duration-300 text-brand-dark font-semibold"
                      />
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-brand-dark mb-3">
                        <Users size={18} className="text-brand-red" />
                        Nombre de Personnes *
                      </label>
                      <select
                        name="guests"
                        value={formData.guests}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-4 rounded-[20px] bg-white border-2 border-brand-red/10 focus:border-brand-gold focus:outline-none transition-all duration-300 text-brand-dark font-semibold"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                          <option key={num} value={num}>{num} personne{num > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </motion.div>
                  </div>

                  {/* Time */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                  >
                    <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-brand-dark mb-3">
                      <Clock size={18} className="text-brand-red" />
                      Heure *
                    </label>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-brand-dark/50 mb-2 uppercase tracking-wider">Déjeuner</p>
                        <div className="grid grid-cols-4 gap-2">
                          {timeSlots.lunch.map(time => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setFormData({...formData, time})}
                              className={`py-3 rounded-[12px] font-black text-sm transition-all duration-300 ${
                                formData.time === time
                                  ? 'bg-brand-red text-white'
                                  : 'bg-white text-brand-dark hover:bg-brand-gold hover:text-brand-dark border-2 border-brand-red/10'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-brand-dark/50 mb-2 uppercase tracking-wider">Dîner</p>
                        <div className="grid grid-cols-4 gap-2">
                          {timeSlots.dinner.map(time => (
                            <button
                              key={time}
                              type="button"
                              onClick={() => setFormData({...formData, time})}
                              className={`py-3 rounded-[12px] font-black text-sm transition-all duration-300 ${
                                formData.time === time
                                  ? 'bg-brand-red text-white'
                                  : 'bg-white text-brand-dark hover:bg-brand-gold hover:text-brand-dark border-2 border-brand-red/10'
                              }`}
                            >
                              {time}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Notes */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 }}
                  >
                    <label className="flex items-center gap-2 text-sm font-black uppercase tracking-widest text-brand-dark mb-3">
                      Notes Spéciales
                    </label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      rows={3}
                      className="w-full px-6 py-4 rounded-[20px] bg-white border-2 border-brand-red/10 focus:border-brand-gold focus:outline-none transition-all duration-300 text-brand-dark font-semibold resize-none"
                      placeholder="Allergies, occasion spéciale, préférences..."
                    />
                  </motion.div>

                  {/* Submit */}
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-5 sm:py-6 bg-brand-red text-white rounded-[24px] font-black uppercase tracking-widest text-base sm:text-lg shadow-xl hover:bg-brand-dark transition-all duration-300"
                  >
                    Confirmer la Réservation
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                    className="w-24 h-24 bg-brand-gold rounded-full flex items-center justify-center mb-6"
                  >
                    <span className="text-5xl">✓</span>
                  </motion.div>
                  <h3 className="text-4xl font-black uppercase tracking-tighter text-brand-red mb-4">
                    Réservation Confirmée!
                  </h3>
                  <p className="text-lg text-brand-dark/70 max-w-md">
                    Merci {formData.name}! Nous avons bien reçu votre demande de réservation. 
                    Nous vous confirmerons par email dans les plus brefs délais.
                  </p>
                  <div className="mt-8 p-6 bg-brand-black/10 rounded-[24px] border-2 border-brand-black/30">
                    <p className="text-sm font-bold text-brand-dark">
                      📞 Pour toute urgence: <span className="text-brand-red">03 88 77 91 00</span>
                    </p>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
