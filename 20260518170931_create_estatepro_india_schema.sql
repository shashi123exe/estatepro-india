/*
  # EstatePro India - Initial Schema

  ## Overview
  Sets up the core tables for a real estate platform targeting the Indian market.

  ## New Tables

  ### cities
  - `id` (uuid, pk)
  - `name` (text) - City name
  - `state` (text) - State name
  - `image_url` (text) - Hero image for the city
  - `property_count` (int) - Cached count of listings
  - `slug` (text, unique) - URL-friendly identifier

  ### properties
  - `id` (uuid, pk)
  - `title` (text)
  - `description` (text)
  - `price` (bigint) - Price in INR
  - `price_per_sqft` (int)
  - `property_type` (text) - apartment, villa, plot, commercial, pg
  - `listing_type` (text) - buy, rent, pg
  - `bedrooms` (int)
  - `bathrooms` (int)
  - `area_sqft` (int)
  - `floor` (int)
  - `total_floors` (int)
  - `furnished_status` (text) - furnished, semi-furnished, unfurnished
  - `address` (text)
  - `locality` (text)
  - `city_id` (uuid, fk -> cities)
  - `latitude` (numeric)
  - `longitude` (numeric)
  - `images` (text[]) - Array of image URLs
  - `amenities` (text[])
  - `is_featured` (bool)
  - `is_verified` (bool)
  - `posted_by_name` (text)
  - `posted_by_phone` (text)
  - `created_at` (timestamptz)

  ### testimonials
  - `id` (uuid, pk)
  - `name` (text)
  - `location` (text)
  - `avatar_url` (text)
  - `rating` (int)
  - `review` (text)
  - `property_type` (text)
  - `created_at` (timestamptz)

  ## Security
  - RLS enabled on all tables with public SELECT access for published data
*/

-- Cities table
CREATE TABLE IF NOT EXISTS cities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  state text NOT NULL,
  image_url text NOT NULL DEFAULT '',
  property_count int NOT NULL DEFAULT 0,
  slug text UNIQUE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE cities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view cities"
  ON cities FOR SELECT
  TO anon, authenticated
  USING (true);

-- Properties table
CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  price bigint NOT NULL,
  price_per_sqft int,
  property_type text NOT NULL DEFAULT 'apartment',
  listing_type text NOT NULL DEFAULT 'buy',
  bedrooms int,
  bathrooms int,
  area_sqft int,
  floor int,
  total_floors int,
  furnished_status text DEFAULT 'unfurnished',
  address text NOT NULL DEFAULT '',
  locality text NOT NULL DEFAULT '',
  city_id uuid REFERENCES cities(id) ON DELETE SET NULL,
  latitude numeric(10,7),
  longitude numeric(10,7),
  images text[] DEFAULT '{}',
  amenities text[] DEFAULT '{}',
  is_featured bool NOT NULL DEFAULT false,
  is_verified bool NOT NULL DEFAULT false,
  posted_by_name text NOT NULL DEFAULT '',
  posted_by_phone text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view properties"
  ON properties FOR SELECT
  TO anon, authenticated
  USING (true);

-- Testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  location text NOT NULL,
  avatar_url text DEFAULT '',
  rating int NOT NULL DEFAULT 5,
  review text NOT NULL,
  property_type text DEFAULT 'apartment',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view testimonials"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (true);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_properties_city ON properties(city_id);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON properties(is_featured) WHERE is_featured = true;
CREATE INDEX IF NOT EXISTS idx_properties_listing_type ON properties(listing_type);
CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(property_type);
