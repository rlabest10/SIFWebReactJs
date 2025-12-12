// src/supabase.js
import { createClient } from '@supabase/supabase-js';

//const SUPABASE_URL = 'https://ugtticoqmsxxwfnjmhvf.supabase.co'
//const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVndHRpY29xbXN4eHdmbmptaHZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUwMzE4OTgsImV4cCI6MjA4MDYwNzg5OH0.0muF5NRkDdiBuPOr_Y6yhYUPDD-s_MyftnaOvQdQQyo'

const SUPABASE_URL=import.meta.env.VITE_SUPABASE_URL
const SUPABASE_KEY=import.meta.env.VITE_SUPABASE_KEY

const client = createClient(SUPABASE_URL, SUPABASE_KEY);

export default client