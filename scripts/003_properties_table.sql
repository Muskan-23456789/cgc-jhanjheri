CREATE TABLE IF NOT EXISTS public.properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  address text NOT NULL,
  property_type text NOT NULL, -- apartment, house, studio, condo
  bedrooms integer NOT NULL,
  bathrooms integer NOT NULL,
  sqft integer NOT NULL,
  monthly_rent integer NOT NULL,
  security_deposit integer NOT NULL,
  available_from date NOT NULL,
  pets_allowed boolean DEFAULT false,
  furnished boolean DEFAULT false,
  additional_rules text,
  amenities text[] DEFAULT '{}', -- array of amenity names
  images text[] DEFAULT '{}', -- array of image URLs
  status text DEFAULT 'active', -- active, rented, archived
  ai_score integer, -- 0-100 AI match score
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "properties_select_public"
  ON public.properties FOR SELECT
  USING (status = 'active');

CREATE POLICY "properties_select_own"
  ON public.properties FOR SELECT
  USING (auth.uid() = owner_id);
CREATE POLICY "properties_insert_own"
  ON public.properties FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "properties_update_own"
  ON public.properties FOR UPDATE
  USING (auth.uid() = owner_id);

-- Owners can delete their own properties
CREATE POLICY "properties_delete_own"
  ON public.properties FOR DELETE
  USING (auth.uid() = owner_id);

-- Create index for faster queries
CREATE INDEX idx_properties_owner_id ON public.properties(owner_id);
CREATE INDEX idx_properties_status ON public.properties(status);
CREATE INDEX idx_properties_monthly_rent ON public.properties(monthly_rent);
CREATE INDEX idx_properties_bedrooms ON public.properties(bedrooms);
