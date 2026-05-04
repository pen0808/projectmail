-- schema.sql
-- Run this script in the SQL Editor of your Supabase Dashboard

-- Create sequences table
CREATE TABLE public.sequences (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  input_offer text NOT NULL,
  input_audience text NOT NULL,
  input_benefit text NOT NULL,
  input_cta text NOT NULL,
  tone text NOT NULL,
  status text DEFAULT 'draft' NOT NULL,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.sequences ENABLE ROW LEVEL SECURITY;

-- Policies for sequences
CREATE POLICY "Users can view their own sequences"
  ON public.sequences FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own sequences"
  ON public.sequences FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own sequences"
  ON public.sequences FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own sequences"
  ON public.sequences FOR DELETE
  USING (auth.uid() = user_id);


-- Create emails table
CREATE TABLE public.emails (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  sequence_id uuid REFERENCES public.sequences(id) ON DELETE CASCADE NOT NULL,
  email_position integer NOT NULL,
  subject text NOT NULL,
  body text NOT NULL,
  angle text,
  created_at timestamptz DEFAULT now() NOT NULL
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.emails ENABLE ROW LEVEL SECURITY;

-- Policies for emails
CREATE POLICY "Users can view emails of their sequences"
  ON public.emails FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.sequences
      WHERE id = public.emails.sequence_id
      AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert emails for their sequences"
  ON public.emails FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.sequences
      WHERE id = public.emails.sequence_id
      AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can update emails of their sequences"
  ON public.emails FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.sequences
      WHERE id = public.emails.sequence_id
      AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete emails of their sequences"
  ON public.emails FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.sequences
      WHERE id = public.emails.sequence_id
      AND user_id = auth.uid()
    )
  );
