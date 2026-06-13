// src/supabaseClient.js
// IMPORTANTE: Usa esta URL, no el nombre del paquete
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const supabaseUrl = 'https://dpncyzmodrxcvorawduo.supabase.co';
const supabaseKey = 'sb_publishable_j9PteZX01n8iRJxqI-7rwA_2wu6jH8G';

export const supabase = createClient(supabaseUrl, supabaseKey);