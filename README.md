# LUXE Bespoke Travel Portal

A production-ready, full-stack luxury travel booking platform featuring VIP services, global travel packages, and a premium Onyx & Gold design aesthetic. Experience the world's most exclusive travel services with seamless booking and elegant interactions.

![LUXE Travel Portal](https://img.shields.io/badge/LUXE-Travel%20Portal-C5A059?style=for-the-badge)

## 🎨 Design Philosophy

LUXE embodies the essence of luxury travel with a meticulously crafted design:

- **Color Palette**: Strictly Onyx (#050505) and Gold (#C5A059, #E0C689)
- **Typography**: Playfair Display (serif, italicized) for headings, Inter (sans-serif) for body
- **3D Hero Element**: Liquid-distorted gold sphere with React Three Fiber that reacts to mouse movement
- **Smooth Animations**: Framer Motion for buttery-smooth, premium-feeling interactions
- **Visual Flare**: Every hover, click, and scroll interaction is animated to perfection

## ✨ Key Features

### 🛫 VIP Services
- **Private Jets** - Exclusive air travel experiences
- **Rail Takeovers** - Luxury train journeys
- **Armored Convoys** - Premium ground transportation
- **Explore the Europe** - Comprehensive European tours
- **Travel THE AMERICA (North and South)** - Pan-American adventures
- **A Trip to Australia and New Zealand** - Oceania exploration

### 🌍 Global Destinations
Travel packages organized by continents and zones:
- **Europe**: France, Italy, Switzerland, Monaco, Spain, Greece, and more
- **Asia Pacific**: Japan, India, Bali, Maldives, Thailand, Singapore, Dubai, and more
- **Americas**: United States, Canada, Mexico, Brazil, Argentina, and more
- **Island Paradises**: Seychelles, Mauritius, Bora Bora, Fiji, Caribbean, and more
- **Africa & Middle East**: South Africa, Morocco, Egypt, Kenya, UAE, and more
- **Oceania**: Australia, New Zealand, Fiji, Tahiti, and more

### 💰 Multi-Currency Support
- Real-time currency conversion (USD, EUR, INR)
- Instant price updates across all services
- Context-based currency management

### 📱 Advanced Booking Form
- **International Phone Support**: Country code selector with 50+ countries
- **Email & Phone Validation**: Strict regex validation for data integrity
- **Travel Companions**: Add/remove multiple companions with individual details
- **Draft Recovery**: Auto-save to localStorage for seamless form recovery
- **Instant Submission**: Direct navigation to thank you page upon validation

### 🎭 Interactive Elements
- 3D gold sphere hero that responds to mouse movement
- Hover animations with gold glow effects
- Smooth page transitions
- Animated success states

## 🏗 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Production-ready motion library
- **React Three Fiber** - React renderer for Three.js
- **React Router** - Declarative routing
- **Lucide React** - Beautiful icon library

### Backend
- **Python 3.8+** - Modern Python
- **FastAPI** - High-performance web framework
- **SQLAlchemy** - SQL toolkit and ORM
- **SQLite** - Lightweight database
- **Pydantic** - Data validation using Python type annotations

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm
- Python 3.8+
- pip (Python package manager)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment (recommended):
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Start the FastAPI server:
```bash
uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`

**Note**: The backend is optional as the frontend works standalone with direct form submission.

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:3000`

## 📁 Project Structure

```
LUXE-Travels/
├── backend/
│   ├── main.py              # FastAPI application and routes
│   ├── database.py          # SQLAlchemy models and database setup
│   └── requirements.txt     # Python dependencies
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── HeroGlobe.jsx           # 3D gold sphere hero element
│   │   │   ├── VIPCard.jsx             # VIP service cards
│   │   │   ├── BookingForm.jsx         # Main booking form
│   │   │   ├── CurrencySelector.jsx    # Currency switcher
│   │   │   ├── CountryCodeSelector.jsx # Phone country code selector
│   │   │   └── Footer.jsx              # Footer with creator info
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx                # Main landing page
│   │   │   └── ThankYou.jsx            # Success/thank you page
│   │   │
│   │   ├── context/
│   │   │   └── CurrencyProvider.jsx    # Currency context provider
│   │   │
│   │   ├── App.jsx                     # Main app component
│   │   ├── main.jsx                    # Entry point
│   │   └── index.css                   # Global styles
│   │
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## 🎯 Usage Guide

### For Users

1. **Select a Service**
   - Choose from VIP services (Private Jets, Rail Takeovers, etc.)
   - Or select a destination from Global Destinations
   - Services are highlighted when selected

2. **Choose Currency**
   - Select your preferred currency (USD, EUR, INR)
   - All prices update instantly

3. **Fill Booking Form**
   - Enter your full name
   - Provide a valid email address
   - Select country code and enter phone number
   - Optionally add travel companions

4. **Authorize Journey**
   - Click "Authorize Journey" button
   - Instantly redirected to thank you page
   - View booking confirmation details

### For Developers

#### Adding New Services
Edit `frontend/src/pages/Home.jsx`:
```javascript
const VIP_SERVICES = [
  { service: 'Your Service', price: 50000, icon: YourIcon },
];
```

#### Adding New Destinations
Edit the `TRAVEL_PACKAGES` array in `frontend/src/pages/Home.jsx`:
```javascript
{
  zone: 'Your Zone',
  destinations: [
    { name: 'Destination', price: 15000 },
  ],
}
```

#### Customizing Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  onyx: '#050505',
  'champagne-gold': '#C5A059',
  'stardust-gold': '#E0C689',
  'iron-ore': '#262626',
}
```

## 🔧 API Endpoints (Optional Backend)

The backend is optional. If running:

- `GET /` - API status check
- `POST /api/book` - Create a new booking (currently not used by frontend)
- `GET /api/bookings` - Get all bookings

## 📝 Environment Configuration

- **Backend Port**: 8000 (default)
- **Frontend Port**: 3000 (default)
- **Database**: SQLite (auto-created as `luxe_travels.db`)
- **CORS**: Enabled for local development

## 🎨 Design System

### Colors
- **Onyx**: `#050505` - Primary background
- **Champagne Gold**: `#C5A059` - Primary accent
- **Stardust Gold**: `#E0C689` - Secondary accent
- **Iron Ore**: `#262626` - Borders and subtle elements

### Typography
- **Headings**: Playfair Display (serif, italicized)
- **Body**: Inter (sans-serif, high kerning)

### Animations
- Hover effects: Scale and lift with gold glow
- Transitions: Smooth, buttery animations (0.3-0.6s)
- Page transitions: Fade and slide effects

## 🌟 Features in Detail

### Country Code Selector
- 50+ countries with flags
- Search functionality
- Dropdown with smooth animations
- Integrated with phone validation

### Currency Conversion
- Real-time conversion rates
- USD, EUR, INR support
- Context-based state management
- Instant price updates

### Form Validation
- Email regex validation
- Phone number validation (country-specific)
- Name length validation
- Real-time error display

### Local Storage
- Auto-save form drafts
- Companion data persistence
- Country code persistence
- Automatic recovery on page reload

## 📦 Dependencies

### Frontend
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.20.0",
  "framer-motion": "^10.16.16",
  "lucide-react": "^0.294.0",
  "three": "^0.158.0",
  "@react-three/fiber": "^8.15.11",
  "@react-three/drei": "^9.88.13"
}
```

### Backend
```
fastapi==0.104.1
uvicorn[standard]==0.24.0
sqlalchemy==2.0.23
pydantic[email]==2.5.0
python-multipart==0.0.6
```

## 🚧 Future Enhancements

- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Booking management dashboard
- [ ] User authentication
- [ ] Booking history
- [ ] Real-time currency API integration
- [ ] Multi-language support
- [ ] Advanced filtering for destinations

## 👨‍💻 Author

**Himansu Kumar Sahu**

- GitHub: [@himansu1211](https://github.com/himansu1211)
- LinkedIn: [Himansu Kumar Sahu](https://www.linkedin.com/in/himansu-kumar-sahu-377916334)

## 📄 License

This project is open source and available for educational purposes.

## 🙏 Acknowledgments

- Design inspiration from luxury travel brands
- Icons by [Lucide](https://lucide.dev/)
- Fonts by Google Fonts (Playfair Display, Inter)
- 3D graphics powered by Three.js and React Three Fiber

---

**Built with luxury in mind. Every interaction is crafted to feel premium and smooth.**

*The World, Unwritten.* ✨
