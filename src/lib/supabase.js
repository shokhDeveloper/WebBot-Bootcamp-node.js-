const { createClient } = require('@supabase/supabase-js');
const c = require('config');

const supabase = createClient(c.get("PROJECT_URL"), c.get("PROJECT_KEY"))

module.exports = supabase;