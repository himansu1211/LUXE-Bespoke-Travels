import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';
import { useCurrency } from '../context/CurrencyProvider';
import Footer from '../components/Footer';

export default function ThankYou() {
  const location = useLocation();
  const navigate = useNavigate();
  const { formatPrice } = useCurrency();
  const booking = location.state?.booking;

  return (
    <div className="min-h-screen bg-onyx flex items-center justify-center px-4">
      <motion.div
        className="max-w-2xl w-full text-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <AnimatePresence>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            className="mb-8 flex justify-center"
          >
            <div className="relative">
              <motion.div
                className="absolute inset-0 bg-champagne-gold rounded-full blur-2xl opacity-50"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <CheckCircle
                size={120}
                className="relative text-champagne-gold"
                strokeWidth={1.5}
              />
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.h1
          className="font-playfair text-5xl md:text-7xl italic text-stardust-gold mb-6 text-shadow-gold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          Journey Authorized
        </motion.h1>

        <motion.div
          className="space-y-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <p className="font-inter text-xl text-champagne-gold">
            Thank you for choosing LUXE.
          </p>
          <p className="font-inter text-lg text-stardust-gold max-w-xl mx-auto">
            We ensure your travel with comfort and the ultimate luxury with us. Our manager will soon reach out to you for more details and finalization.
          </p>
        </motion.div>

        {booking && (
          <motion.div
            className="bg-iron-ore border border-iron-ore rounded-lg p-6 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="font-playfair text-2xl italic text-stardust-gold mb-4">
              Booking Details
            </h3>
            <div className="space-y-2 text-left max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-champagne-gold">Name:</span>
                <span className="text-stardust-gold">{booking.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-champagne-gold">Email:</span>
                <span className="text-stardust-gold">{booking.email}</span>
              </div>
              {booking.phone && (
                <div className="flex justify-between">
                  <span className="text-champagne-gold">Phone:</span>
                  <span className="text-stardust-gold">{booking.phone}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-champagne-gold">Service:</span>
                <span className="text-stardust-gold">{booking.service_type}</span>
              </div>
              {booking.final_price > 0 && (
                <div className="flex justify-between">
                  <span className="text-champagne-gold">Total:</span>
                  <span className="text-stardust-gold">
                    {formatPrice(booking.final_price)}
                  </span>
                </div>
              )}
              {booking.currency && (
                <div className="flex justify-between text-sm">
                  <span className="text-champagne-gold/70">Currency:</span>
                  <span className="text-stardust-gold/70">{booking.currency}</span>
                </div>
              )}
              {booking.companions > 0 && (
                <div className="flex justify-between">
                  <span className="text-champagne-gold">Companions:</span>
                  <span className="text-stardust-gold">{booking.companions}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}

        <motion.button
          onClick={() => navigate('/')}
          className="px-8 py-3 bg-champagne-gold text-onyx rounded-lg font-inter font-semibold hover:bg-stardust-gold transition-colors"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Return Home
        </motion.button>
      </motion.div>

      <Footer />
    </div>
  );
}

