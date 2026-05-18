export interface Database {
  public: {
    Tables: {
      cities: {
        Row: City;
        Insert: Omit<City, 'id' | 'created_at'>;
        Update: Partial<Omit<City, 'id' | 'created_at'>>;
      };
      properties: {
        Row: Property;
        Insert: Omit<Property, 'id' | 'created_at'>;
        Update: Partial<Omit<Property, 'id' | 'created_at'>>;
      };
      testimonials: {
        Row: Testimonial;
        Insert: Omit<Testimonial, 'id' | 'created_at'>;
        Update: Partial<Omit<Testimonial, 'id' | 'created_at'>>;
      };
    };
  };
}

export interface City {
  id: string;
  name: string;
  state: string;
  image_url: string;
  property_count: number;
  slug: string;
  created_at: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  price_per_sqft: number | null;
  property_type: 'apartment' | 'villa' | 'plot' | 'commercial' | 'pg';
  listing_type: 'buy' | 'rent' | 'pg';
  bedrooms: number | null;
  bathrooms: number | null;
  area_sqft: number | null;
  floor: number | null;
  total_floors: number | null;
  furnished_status: 'furnished' | 'semi-furnished' | 'unfurnished' | null;
  address: string;
  locality: string;
  city_id: string | null;
  latitude: number | null;
  longitude: number | null;
  images: string[];
  amenities: string[];
  is_featured: boolean;
  is_verified: boolean;
  posted_by_name: string;
  posted_by_phone: string;
  created_at: string;
  city?: City;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  avatar_url: string;
  rating: number;
  review: string;
  property_type: string;
  created_at: string;
}
