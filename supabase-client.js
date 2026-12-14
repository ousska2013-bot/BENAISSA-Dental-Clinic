(function () {
  const url = window.SUPABASE_URL;
  const key = window.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key || !window.supabase || !window.supabase.createClient) {
    console.error("Supabase configuration or library is missing.");
    window.dbConnectionState = "not_configured";
    return;
  }
  window.db = window.supabase.createClient(url, key);
  window.dbConnectionState = "checking";
  window.dbConnectionPromise = window.db
    .from("doctors")
    .select("id", { count: "exact", head: true })
    .then(({ error }) => {
      window.dbConnectionState = error ? "error" : "connected";
      if (error) console.error("Supabase connection check failed:", error.message);
      else console.info("Supabase database connection verified.");
      window.dispatchEvent(new CustomEvent("supabase-connection", { detail: window.dbConnectionState }));
    });
})();