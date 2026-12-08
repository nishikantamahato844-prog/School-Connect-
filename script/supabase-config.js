const SUPABASE_URL = "https://vhvcrufssugzoqkqqwvb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_oOAzhf5FbAZiPXHmtQSVww_cBpMP_x5";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);