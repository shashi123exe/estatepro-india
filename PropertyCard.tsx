import { useState } from 'react';
import { Heart, MapPin, BedDouble, Bath, Maximize2, CheckCircle2, Phone, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Property } from '../lib/database.types';
import { formatPrice, formatArea } from '../lib/utils';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [imgIndex, setImgIndex] = useState(0);
  const images = property.images?.length ? property.images : ['https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg'];

  const prevImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i - 1 + images.length) % images.length);
  };
  const nextImg = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgIndex((i) => (i + 1) % images.length);
  };

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-gray-200 hover:-translate-y-1">
      {/* Image */}
      <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
        <img
          src={images[imgIndex]}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Nav arrows — show on hover */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImg}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
            >
              <ChevronLeft className="w-4 h-4 text-gray-700" />
            </button>
            <button
              onClick={nextImg}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:bg-white"
            >
              <ChevronRight className="w-4 h-4 text-gray-700" />
            </button>
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
              {images.map((_, i) => (
                <span
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${i === imgIndex ? 'bg-white' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </>
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span
            className={`px-2.5 py-1 text-[11px] font-bold rounded-full uppercase tracking-wide ${
              property.listing_type === 'buy'
                ? 'bg-blue-600 text-white'
                : property.listing_type === 'rent'
                ? 'bg-emerald-600 text-white'
                : 'bg-orange-500 text-white'
            }`}
          >
            {property.listing_type === 'buy' ? 'For Sale' : property.listing_type === 'rent' ? 'For Rent' : 'PG'}
          </span>
          {property.is_verified && (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-white/90 text-emerald-700 text-[11px] font-bold rounded-full">
              <CheckCircle2 className="w-3 h-3" />
              Verified
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={(e) => { e.stopPropagation(); setIsWishlisted(!isWishlisted); }}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm ${
            isWishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-400 hover:text-red-500'
          }`}
        >
          <Heart className="w-4 h-4" fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Price */}
        <div className="flex items-start justify-between mb-1.5">
          <div>
            <p className="text-xl font-bold text-gray-900">
              {formatPrice(property.price, property.listing_type)}
            </p>
            {property.price_per_sqft && (
              <p className="text-xs text-gray-400 mt-0.5">
                ₹{property.price_per_sqft.toLocaleString('en-IN')}/sq.ft
              </p>
            )}
          </div>
          <span className="px-2 py-0.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded-md capitalize">
            {property.property_type}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-gray-800 text-sm leading-snug mb-2 line-clamp-1 group-hover:text-amber-600 transition-colors">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <MapPin className="w-3.5 h-3.5 text-gray-400 flex-shrink-0" />
          <span className="truncate">{property.locality}{property.city ? `, ${property.city.name}` : ''}</span>
        </div>

        {/* Specs */}
        {(property.bedrooms || property.bathrooms || property.area_sqft) && (
          <div className="flex items-center gap-4 pt-3 border-t border-gray-100">
            {property.bedrooms && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <BedDouble className="w-3.5 h-3.5 text-gray-400" />
                <span>{property.bedrooms} Beds</span>
              </div>
            )}
            {property.bathrooms && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <Bath className="w-3.5 h-3.5 text-gray-400" />
                <span>{property.bathrooms} Baths</span>
              </div>
            )}
            {property.area_sqft && (
              <div className="flex items-center gap-1.5 text-xs text-gray-600">
                <Maximize2 className="w-3.5 h-3.5 text-gray-400" />
                <span>{formatArea(property.area_sqft)}</span>
              </div>
            )}
          </div>
        )}

        {/* CTA */}
        <div className="flex gap-2 mt-4">
          <button className="flex-1 py-2 text-xs font-semibold bg-amber-500 hover:bg-amber-600 text-white rounded-lg transition-colors">
            View Details
          </button>
          <button className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold border border-gray-200 text-gray-600 hover:border-amber-300 hover:text-amber-600 rounded-lg transition-colors">
            <Phone className="w-3.5 h-3.5" />
            Contact
          </button>
        </div>
      </div>
    </div>
  );
}
