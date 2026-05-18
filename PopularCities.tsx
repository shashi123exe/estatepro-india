import { useEffect, useState } from 'react';
import { ArrowRight, Loader2, MapPin } from 'lucide-react';
import { supabase } from '../lib/supabase';
import type { City } from '../lib/database.types';
import { formatCount } from '../lib/utils';

export default function PopularCities() {
  const [cities, setCities] = useState<City[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCities() {
      const { data } = await supabase
        .from('cities')
        .select('*')
        .order('property_count', { ascending: false })
        .limit(6);
      if (data) setCities(data);
      setLoading(false);
    }
    fetchCities();
  }, []);

  const [first, ...rest] = cities;

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-amber-600 text-sm font-semibold uppercase tracking-widest mb-2">
              Explore India
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight">
              Popular Cities
            </h2>
            <p className="text-gray-500 mt-2 max-w-md">
              Discover properties in India's most sought-after real estate markets.
            </p>
          </div>
          <a
            href="#"
            className="flex items-center gap-1.5 text-sm font-semibold text-amber-600 hover:text-amber-700 whitespace-nowrap group"
          >
            View all cities
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-24">
            <Loader2 className="w-8 h-8 text-amber-500 animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-4">
            {/* Large hero city */}
            {first && (
              <a
                href="#"
                className="col-span-12 md:col-span-6 lg:col-span-5 row-span-2 relative rounded-2xl overflow-hidden group cursor-pointer"
                style={{ minHeight: '420px' }}
              >
                <img
                  src={first.image_url}
                  alt={first.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-gray-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-1.5 text-white/60 text-sm mb-1">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{first.state}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-1">{first.name}</h3>
                  <p className="text-amber-400 font-semibold text-sm">
                    {formatCount(first.property_count)} Properties
                  </p>
                  <div className="mt-4 inline-flex items-center gap-2 text-white text-sm font-medium bg-white/15 hover:bg-white/25 border border-white/20 px-4 py-2 rounded-full transition-colors">
                    Explore {first.name}
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            )}

            {/* Smaller city cards */}
            {rest.map((city) => (
              <a
                key={city.id}
                href="#"
                className="col-span-12 sm:col-span-6 md:col-span-6 lg:col-span-7 relative rounded-2xl overflow-hidden group cursor-pointer"
                style={{ minHeight: '196px' }}
              >
                <img
                  src={city.image_url}
                  alt={city.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-gray-900/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-1 text-white/60 text-xs mb-0.5">
                    <MapPin className="w-3 h-3" />
                    <span>{city.state}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white leading-tight">{city.name}</h3>
                  <p className="text-amber-400 font-semibold text-xs mt-0.5">
                    {formatCount(city.property_count)} Properties
                  </p>
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
