import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCurrency } from '../context/CurrencyProvider';
import { UserPlus, X } from 'lucide-react';
import CountryCodeSelector from './CountryCodeSelector';

export default function BookingForm({ selectedService, selectedPrice }) {
  const navigate = useNavigate();
  const { convert, currency } = useCurrency();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companions: 0,
  });
  const [countryCode, setCountryCode] = useState('+1');
  const [errors, setErrors] = useState({});
  const [companions, setCompanions] = useState([]);

  // Load draft from localStorage
  useEffect(() => {
    const draft = localStorage.getItem('luxe_booking_draft');
    if (draft) {
      try {
        const parsed = JSON.parse(draft);
        setFormData(parsed.formData || formData);
        setCompanions(parsed.companions || []);
      } catch (e) {
        console.error('Failed to load draft:', e);
      }
    }
  }, []);

  // Save draft to localStorage
  useEffect(() => {
    const draft = {
      formData,
      companions,
      countryCode,
    };
    localStorage.setItem('luxe_booking_draft', JSON.stringify(draft));
  }, [formData, companions, countryCode]);

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  };

  const validatePhone = (phone, code) => {
    const digitsOnly = phone.replace(/\D/g, '');
    // Minimum 7 digits for international numbers, 10 for most countries
    const minDigits = code === '+1' ? 10 : 7;
    return digitsOnly.length >= minDigits;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const addCompanion = () => {
    setCompanions([...companions, { name: '', email: '', phone: '' }]);
  };

  const removeCompanion = (index) => {
    setCompanions(companions.filter((_, i) => i !== index));
  };

  const updateCompanion = (index, field, value) => {
    const updated = [...companions];
    updated[index][field] = value;
    setCompanions(updated);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!validatePhone(formData.phone, countryCode)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Create booking data object
    const bookingData = {
      name: formData.name,
      email: formData.email,
      phone: `${countryCode} ${formData.phone}`.trim(),
      service_type: selectedService || 'Custom Travel Package',
      final_price: selectedPrice || 0,
      currency: currency,
      companions: companions.length,
    };

    // Clear draft
    localStorage.removeItem('luxe_booking_draft');
    
    // Navigate to thank you page with booking details
    navigate('/thank-you', { state: { booking: bookingData } });
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      className="space-y-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <label className="block text-stardust-gold mb-2 font-medium">
          Full Name *
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="w-full bg-onyx border border-iron-ore rounded-lg px-4 py-3 text-stardust-gold focus:border-champagne-gold focus:outline-none focus:ring-2 focus:ring-champagne-gold/20"
          placeholder="Enter your full name"
        />
        {errors.name && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-sm mt-1"
          >
            {errors.name}
          </motion.p>
        )}
      </div>

      <div>
        <label className="block text-stardust-gold mb-2 font-medium">
          Email Address *
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full bg-onyx border border-iron-ore rounded-lg px-4 py-3 text-stardust-gold focus:border-champagne-gold focus:outline-none focus:ring-2 focus:ring-champagne-gold/20"
          placeholder="your.email@example.com"
        />
        {errors.email && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-sm mt-1"
          >
            {errors.email}
          </motion.p>
        )}
      </div>

      <div>
        <label className="block text-stardust-gold mb-2 font-medium">
          Phone Number *
        </label>
        <div className="flex space-x-2">
          <CountryCodeSelector
            value={countryCode}
            onChange={setCountryCode}
          />
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="flex-1 bg-onyx border border-iron-ore rounded-lg px-4 py-3 text-stardust-gold focus:border-champagne-gold focus:outline-none focus:ring-2 focus:ring-champagne-gold/20"
            placeholder="Enter phone number"
          />
        </div>
        {errors.phone && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-red-400 text-sm mt-1"
          >
            {errors.phone}
          </motion.p>
        )}
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-stardust-gold font-medium">
            Travel Companions
          </label>
          <motion.button
            type="button"
            onClick={addCompanion}
            className="flex items-center space-x-2 text-champagne-gold hover:text-stardust-gold transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <UserPlus size={18} />
            <span>Add Companion</span>
          </motion.button>
        </div>

        <AnimatePresence>
          {companions.map((companion, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 p-4 bg-iron-ore rounded-lg border border-iron-ore"
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="text-champagne-gold font-medium">
                  Companion {index + 1}
                </h4>
                <motion.button
                  type="button"
                  onClick={() => removeCompanion(index)}
                  className="text-stardust-gold hover:text-red-400"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={18} />
                </motion.button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  type="text"
                  placeholder="Name"
                  value={companion.name}
                  onChange={(e) => updateCompanion(index, 'name', e.target.value)}
                  className="bg-onyx border border-iron-ore rounded px-3 py-2 text-stardust-gold text-sm focus:border-champagne-gold focus:outline-none"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={companion.email}
                  onChange={(e) => updateCompanion(index, 'email', e.target.value)}
                  className="bg-onyx border border-iron-ore rounded px-3 py-2 text-stardust-gold text-sm focus:border-champagne-gold focus:outline-none"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={companion.phone}
                  onChange={(e) => updateCompanion(index, 'phone', e.target.value)}
                  className="bg-onyx border border-iron-ore rounded px-3 py-2 text-stardust-gold text-sm focus:border-champagne-gold focus:outline-none"
                />
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {errors.submit && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-red-400 text-sm"
        >
          {errors.submit}
        </motion.p>
      )}

      {!selectedService && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-champagne-gold text-sm text-center mb-4"
        >
          Please select any service to proceed with booking
        </motion.p>
      )}

      <motion.button
        type="submit"
        disabled={!selectedService}
        className="w-full bg-champagne-gold text-onyx py-4 rounded-lg font-semibold text-lg hover:bg-stardust-gold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        whileHover={selectedService ? { scale: 1.02 } : {}}
        whileTap={selectedService ? { scale: 0.98 } : {}}
      >
        Authorize Journey
      </motion.button>
    </motion.form>
  );
}

