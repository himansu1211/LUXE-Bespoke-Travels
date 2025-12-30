import { motion } from 'framer-motion';
import { Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-onyx border-t border-iron-ore py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-inter text-stardust-gold">
            Created by <span className="text-champagne-gold font-semibold">Himansu Kumar Sahu</span>
          </p>
          <div className="flex items-center justify-center space-x-6">
            <motion.a
              href="https://github.com/himansu1211"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-stardust-gold hover:text-champagne-gold transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Github size={20} />
              <span className="font-inter">GitHub</span>
            </motion.a>
            <motion.a
              href="https://www.linkedin.com/in/himansu-kumar-sahu-377916334"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-stardust-gold hover:text-champagne-gold transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <Linkedin size={20} />
              <span className="font-inter">LinkedIn</span>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

