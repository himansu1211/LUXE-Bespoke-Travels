import { motion } from 'framer-motion';
import { useCurrency } from '../context/CurrencyProvider';

const CURRENCIES = ['USD', 'EUR', 'INR'];

export default function CurrencySelector() {
  const { currency, setCurrency } = useCurrency();

  return (
    <div className="flex items-center space-x-2 bg-iron-ore rounded-lg p-1 border border-iron-ore">
      {CURRENCIES.map((curr) => (
        <motion.button
          key={curr}
          onClick={() => setCurrency(curr)}
          className={`px-4 py-2 rounded-md font-inter text-sm font-medium transition-colors ${
            currency === curr
              ? 'bg-champagne-gold text-onyx'
              : 'text-stardust-gold hover:text-champagne-gold'
          }`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {curr}
        </motion.button>
      ))}
    </div>
  );
}

