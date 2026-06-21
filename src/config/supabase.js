import 'react-native-url-polyfill/auto';

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://udpilaegweulakvgdsmq.supabase.co';

const supabaseAnonKey = 'sb_publishable_3yFS1rE_k6RjHnaoZAJqaw_26ZaaYD6';
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
