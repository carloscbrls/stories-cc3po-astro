// The spine (cc3po-ops Supabase). The anon key is public by design — it
// ships in page source across the fleet; the stories_intake table's RLS
// policy (anon INSERT only, no SELECT grant) does the protecting.
// Same pattern as academy.cc3po.com's academy.mjs and music's spine.ts.
export const spine = {
  url: 'https://cdrcgmdvepxwsbqaifxv.supabase.co',
  anonKey:
    'sb_publishable_8Q0yJ7lJjq3AMsTyhbPxzA_ZX7eHnCT',
};
