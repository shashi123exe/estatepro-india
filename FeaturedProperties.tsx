import { useEffect, useState } from 'react';
import { ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { Property } from '../lib/database.types';
import PropertyCard from './PropertyCard';

const filterTabs = ['All', 'For Sale', 'For Rent', 'Premium', 'New Launch'];

export default function FeaturedProperties() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    async function fetchProperties() {
      setLoading(true);
      const { data } = await supabase
        .from('properties')
        .select('*, city:cities(*)')
        .eq('is_featured', true)
        .order('created_at', { ascending: false })
        .limit(6);
      if (data) setProperties(data as Property[]);
      setLoading(false);
    }
    fetchProperties();
  }, []);

  const filtered = properties.filter((p) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'For Sale') return p.listing_type === 'buy';
    if (activeFilter === 'For Rent') return p.listing_type === 'rent';
    if (activeFilter === 'Premium') return p.price >= 10000000;
    return true;
  });

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-amber-600 text-sm font-semibold uppercase tracking-widest mb-2">
              Hand-Picked for You
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Featured Properties
            </h2>
            <p className="text-gray-500 mt-2 max-w-md">
              Curated selection of premium, RERA-verified listings from India's top builders and sellers.
            </p>
          </div>
          <a
            href="#"
            className="flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700 whitespace-nowrap group"
          >
            View all properties
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto no-scrollbar pb-1">
          {filterTabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                activeFilter === tab
                  ? 'bg-amber-500 text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-amber-300 hover:text-amber-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}

        {/* CTA Banner */}
        <div className="mt-14 rounded-2xl bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Have a property to sell or rent?
            </h3>
            <p className="text-gray-400 text-sm max-w-md">
              List for free and connect with lakhs of active buyers and tenants across India. Zero brokerage.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold rounded-xl hover:from-amber-600 hover:to-orange-600 transition-all shadow-md hover:shadow-lg whitespace-nowrap">
              Post Free Property
            </button>
            <button className="px-6 py-3 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-all whitespace-nowrap">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
