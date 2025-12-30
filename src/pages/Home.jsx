import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Plane, Shield, Train, Globe, Map, MapPin } from 'lucide-react';
import HeroGlobe from '../components/HeroGlobe';
import VIPCard from '../components/VIPCard';
import BookingForm from '../components/BookingForm';
import CurrencySelector from '../components/CurrencySelector';
import Footer from '../components/Footer';
import { useCurrency } from '../context/CurrencyProvider';

const VIP_SERVICES = [
  { service: 'Private Jets', price: 50000, icon: Plane },
  { service: 'Rail Takeovers', price: 25000, icon: Train },
  { service: 'Armored Convoys', price: 75000, icon: Shield },
  { service: 'Explore the Europe', price: 35000, icon: Globe },
  { service: 'Travel THE AMERICA (North and South)', price: 45000, icon: Map },
  { service: 'A Trip to Australia and New Zealand', price: 40000, icon: MapPin },
];

const TRAVEL_PACKAGES = [
  {
    zone: 'Europe',
    destinations: [
      { name: 'France', price: 15000 },
      { name: 'Italy', price: 14000 },
      { name: 'Switzerland', price: 18000 },
      { name: 'Monaco', price: 20000 },
      { name: 'Spain', price: 13000 },
      { name: 'Greece', price: 12000 },
      { name: 'Santorini', price: 16000 },
      { name: 'United Kingdom', price: 15000 },
      { name: 'Germany', price: 14000 },
      { name: 'Austria', price: 15000 },
    ],
  },
  {
    zone: 'Asia Pacific',
    destinations: [
      { name: 'Japan', price: 18000 },
      { name: 'India', price: 8000 },
      { name: 'Bali', price: 10000 },
      { name: 'Maldives', price: 22000 },
      { name: 'Thailand', price: 9000 },
      { name: 'Singapore', price: 16000 },
      { name: 'Dubai', price: 19000 },
      { name: 'Hong Kong', price: 17000 },
      { name: 'South Korea', price: 15000 },
      { name: 'Vietnam', price: 8500 },
    ],
  },
  {
    zone: 'Americas',
    destinations: [
      { name: 'United States', price: 20000 },
      { name: 'Canada', price: 18000 },
      { name: 'Mexico', price: 11000 },
      { name: 'Brazil', price: 12000 },
      { name: 'Argentina', price: 13000 },
      { name: 'Chile', price: 14000 },
      { name: 'Peru', price: 12000 },
      { name: 'Costa Rica', price: 11000 },
    ],
  },
  {
    zone: 'Island Paradises',
    destinations: [
      { name: 'Seychelles', price: 25000 },
      { name: 'Mauritius', price: 20000 },
      { name: 'Bora Bora', price: 28000 },
      { name: 'Fiji', price: 22000 },
      { name: 'Maldives', price: 22000 },
      { name: 'Caribbean', price: 19000 },
      { name: 'Hawaii', price: 21000 },
      { name: 'Tahiti', price: 26000 },
    ],
  },
  {
    zone: 'Africa & Middle East',
    destinations: [
      { name: 'South Africa', price: 15000 },
      { name: 'Morocco', price: 12000 },
      { name: 'Egypt', price: 11000 },
      { name: 'Kenya', price: 13000 },
      { name: 'Tanzania', price: 14000 },
      { name: 'Dubai', price: 19000 },
      { name: 'Qatar', price: 17000 },
      { name: 'Saudi Arabia', price: 16000 },
    ],
  },
  {
    zone: 'Oceania',
    destinations: [
      { name: 'Australia', price: 20000 },
      { name: 'New Zealand', price: 18000 },
      { name: 'Fiji', price: 22000 },
      { name: 'Tahiti', price: 26000 },
      { name: 'Cook Islands', price: 21000 },
    ],
  },
];

export default function Home() {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedPrice, setSelectedPrice] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);
  const { formatPrice } = useCurrency();

  const handleMouseMove = (e) => {
    if (heroRef.current) {
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      setMousePosition({ x, y });
    }
  };

  const handleServiceSelect = (service, price) => {
    setSelectedService(service);
    setSelectedPrice(price);
  };

  return (
    <div className="min-h-screen bg-onyx">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
        onMouseMove={handleMouseMove}
      >
        <div className="absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#C5A059" />
            <HeroGlobe mousePosition={mousePosition} />
            <OrbitControls enableZoom={false} enablePan={false} />
          </Canvas>
        </div>
        
        <div className="relative z-10 text-center">
          <motion.h1
            className="font-playfair text-7xl md:text-9xl italic text-stardust-gold text-shadow-gold mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
          >
            The World, Unwritten.
          </motion.h1>
          <motion.p
            className="font-inter text-xl md:text-2xl text-champagne-gold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            Bespoke Travel Experiences Beyond Imagination
          </motion.p>
        </div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-champagne-gold rounded-full flex items-start justify-center p-2">
            <motion.div
              className="w-1 h-3 bg-champagne-gold rounded-full"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* VIP Services Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-playfair text-5xl md:text-6xl italic text-stardust-gold mb-4">
              VIP Services
            </h2>
            <p className="font-inter text-lg text-champagne-gold max-w-2xl mx-auto">
              Select your preferred mode of luxury travel
            </p>
          </motion.div>

          <div className="mb-8 flex justify-center">
            <CurrencySelector />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {VIP_SERVICES.map((item, index) => (
              <VIPCard
                key={item.service}
                service={item.service}
                price={item.price}
                icon={item.icon}
                isSelected={selectedService === item.service}
                onSelect={() => handleServiceSelect(item.service, item.price)}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl mx-auto"
          >
            <div className="border-t border-iron-ore pt-8">
              <h3 className="font-playfair text-3xl italic text-stardust-gold mb-6 text-center">
                Complete Your Journey
              </h3>
              <BookingForm
                selectedService={selectedService}
                selectedPrice={selectedPrice}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Travel Packages Section */}
      <section className="py-20 px-4 md:px-8 bg-iron-ore/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-playfair text-5xl md:text-6xl italic text-stardust-gold mb-4">
              Global Destinations
            </h2>
            <p className="font-inter text-lg text-champagne-gold max-w-2xl mx-auto">
              Curated travel packages for every country, tailored to your desires
            </p>
          </motion.div>

          {/* Travel Packages by Continents/Zones */}
          {TRAVEL_PACKAGES.map((zone, zoneIndex) => (
            <motion.div
              key={zone.zone}
              className="mb-12"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: zoneIndex * 0.1 }}
            >
              <h3 className="font-playfair text-3xl md:text-4xl italic text-champagne-gold mb-6">
                {zone.zone}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                {zone.destinations.map((destination, index) => (
                  <motion.div
                    key={destination.name}
                    className={`border rounded-lg p-4 text-center transition-all cursor-pointer ${
                      selectedService === destination.name
                        ? 'border-champagne-gold bg-iron-ore glow-gold'
                        : 'border-iron-ore hover:border-stardust-gold'
                    }`}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: (zoneIndex * 0.1) + (index * 0.03) }}
                    whileHover={{ y: -5, scale: 1.05 }}
                    onClick={() => handleServiceSelect(destination.name, destination.price)}
                  >
                    <p className="font-inter text-stardust-gold font-medium mb-2">
                      {destination.name}
                    </p>
                    <p className="font-inter text-champagne-gold text-sm">
                      {formatPrice(destination.price)}
                    </p>
                    {selectedService === destination.name && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="mt-2 w-5 h-5 bg-champagne-gold rounded-full mx-auto flex items-center justify-center"
                      >
                        <span className="text-onyx text-xs">✓</span>
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

