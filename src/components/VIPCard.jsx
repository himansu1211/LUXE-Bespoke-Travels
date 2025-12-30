import { motion } from 'framer-motion';
import { useCurrency } from '../context/CurrencyProvider';

export default function VIPCard({ service, price, icon: Icon, isSelected, onSelect }) {
  const { formatPrice } = useCurrency();

  return (
    <motion.div
      className={`relative cursor-pointer rounded-lg border-2 p-6 transition-all ${
        isSelected
          ? 'border-champagne-gold bg-iron-ore glow-gold'
          : 'border-iron-ore bg-transparent hover:border-stardust-gold'
      }`}
      whileHover={{ 
        y: -8,
        scale: 1.02,
        boxShadow: '0 20px 40px rgba(197, 160, 89, 0.3)',
      }}
      whileTap={{ scale: 0.98 }}
      onClick={onSelect}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center space-y-4">
        {Icon && (
          <motion.div
            className="text-champagne-gold"
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <Icon size={48} />
          </motion.div>
        )}
        <h3 className="font-playfair text-xl md:text-2xl italic text-stardust-gold text-center break-words px-2">
          {service}
        </h3>
        <p className="text-champagne-gold text-xl font-semibold">
          {formatPrice(price)}
        </p>
        {isSelected && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute top-2 right-2 w-6 h-6 bg-champagne-gold rounded-full flex items-center justify-center"
          >
            <span className="text-onyx text-sm">✓</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

