import { createClient } from "@supabase/supabase-js"; //da import la createClient
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL; // practic citeste URL si API key-ul din fisierul .env - pentru securiatate.
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY; // Daca toate lumea ar avea acces la API-ul meu ar distruge baza de date, plus ca pe git sun API grabber bots
export const supabase = createClient(supabaseUrl, supabaseKey); // da acces si la alte pagini sa foloseasca.
