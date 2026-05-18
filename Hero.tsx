import { useState } from 'react';
import { Search, MapPin, ChevronDown, TrendingUp, Shield, Star } from 'lucide-react';

const listingTabs = ['Buy', 'Rent', 'PG / Co-Living', 'Commercial', 'New Projects'];

const propertyTypes = [
  'All Types',
  'Apartment',
  'Villa',
  'Plot',
  'Builder Floor',
  'Commercial',
];

const budgetOptions = [
  'Any Budget',
  'Under ₹25 Lakh',
  '₹25L – ₹50L',
  '₹50L – ₹1 Cr',
  '₹1 Cr – ₹3 Cr',
  'Above ₹3 Cr',
];

const popularSearches = [
  '3BHK in Mumbai',
  'Flat in Bangalore',
  'Villa in Goa',
  'Office Space Delhi',
  'PG Hyderabad',
];

export default function Hero() {
  const [activeTab, setActiveTab] = useState('Buy');
  const [searchQuery, setSearchQuery] = useState('');
  const [propertyType, setPropertyType] = useState('All Types');
  const [budget, setBudget] = useState('Any Budget');

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg"
          alt="Luxury Indian skyline"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950/80 via-gray-900/70 to-gray-800/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/60 via-transparent to-transparent" />
      </div>

      {/* Floating trust badges */}
      <div className="absolute top-28 right-8 hidden xl:flex flex-col gap-3 z-10">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex items-center gap-3 text-white">
          <div className="w-9 h-9 bg-emerald-500/20 rounded-xl flex items-center justify-center">
            <Shield className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <p className="text-xs font-semibold">RERA Verified</p>
            <p className="text-[11px] text-white/60">100% Authentic</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex items-center gap-3 text-white">
          <div className="w-9 h-9 bg-amber-500/20 rounded-xl flex items-center justify-center">
            <Star className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <p className="text-xs font-semibold">4.9 Rating</p>
            <p className="text-[11px] text-white/60">50K+ Reviews</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex items-center gap-3 text-white">
          <div className="w-9 h-9 bg-blue-500/20 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <p className="text-xs font-semibold">Price Trends</p>
            <p className="text-[11px] text-white/60">Live Market Data</p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-400/30 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            <span className="text-amber-300 text-xs font-semibold tracking-wider uppercase">
              India's Most Trusted Real Estate Platform
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-5">
            Find Your Perfect
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">
              Home in India
            </span>
          </h1>

          <p className="text-lg text-white/70 mb-8 max-w-xl leading-relaxed">
            Explore 2.5 lakh+ verified properties across 500+ cities. Buy, rent, or invest with confidence.
          </p>

          {/* Search Card */}
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            {/* Tabs */}
            <div className="flex border-b border-gray-100 overflow-x-auto no-scrollbar">
              {listingTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-shrink-0 px-5 py-3.5 text-sm font-semibold transition-all border-b-2 whitespace-nowrap ${
                    activeTab === tab
                      ? 'border-amber-500 text-amber-600 bg-amber-50/50'
                      : 'border-transparent text-gray-500 hover:text-gray-700'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Search inputs */}
            <div className="p-4">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Location search */}
                <div className="flex-1 relative">
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-amber-500" strokeWidth={2.5} />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by city, locality or project..."
                    className="w-full pl-9 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all"
                  />
                </div>

                {/* Property type */}
                <div className="relative sm:w-40">
                  <select
                    value={propertyType}
                    onChange={(e) => setPropertyType(e.target.value)}
                    className="w-full appearance-none pl-3 pr-8 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent cursor-pointer"
                  >
                    {propertyTypes.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                {/* Budget */}
                <div className="relative sm:w-44">
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full appearance-none pl-3 pr-8 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent cursor-pointer"
                  >
                    {budgetOptions.map((b) => (
                      <option key={b}>{b}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                {/* Search button */}
                <button className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold rounded-xl transition-all shadow-md hover:shadow-lg active:scale-[0.98] whitespace-nowrap">
                  <Search className="w-4 h-4" strokeWidth={2.5} />
                  Search
                </button>
              </div>

              {/* Popular searches */}
              <div className="flex items-center gap-2 mt-3 flex-wrap">
                <span className="text-xs text-gray-400 font-medium">Trending:</span>
                {popularSearches.map((s) => (
                  <button
                    key={s}
                    className="text-xs px-2.5 py-1 bg-gray-100 hover:bg-amber-50 hover:text-amber-700 text-gray-600 rounded-full transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mt-8">
            {[
              { value: '2.5L+', label: 'Active Listings' },
              { value: '500+', label: 'Cities Covered' },
              { value: '15L+', label: 'Happy Families' },
              { value: '98%', label: 'Satisfaction Rate' },
            ].map((stat) => (
              <div key={stat.label} className="text-white">
                <p className="text-2xl font-bold text-amber-400">{stat.value}</p>
                <p className="text-xs text-white/60 font-medium mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-5 h-8 border-2 border-white/30 rounded-full flex items-start justify-center pt-1">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}
