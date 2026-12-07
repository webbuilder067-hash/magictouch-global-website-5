
// MAGIC TOUCH GLOBAL LIMITED
// PUBLIC WEBSITE - SUPABASE CONNECTION

document.addEventListener("DOMContentLoaded", async function () {
  const SUPABASE_URL = "https://ydkyzmppqvqzsweqepir.supabase.co";

  const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_F0wnowBq4lBnivN6lA2f-g_xp0v5pdM";

  const serviceGrid = document.querySelector(".service-grid");

  if (!serviceGrid) return;

  if (!window.supabase) {
    console.warn("Supabase library has not loaded.");
    return;
  }

  const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );

  try {
    const { data, error } = await supabaseClient
      .from("services")
      .select("title, description, is_active, display_order")
      .eq("is_active", true)
      .order("display_order", { ascending: true });

    if (error) throw error;

    // Keep the original website cards if the database is empty.
    if (!data || data.length === 0) return;

    serviceGrid.innerHTML = data.map(function (service, index) {
      const number = String(index + 1).padStart(2, "0");

      return `
        <article>
          <small>${number}</small>
          <b>✧</b>
          <h3>${escapeHTML(service.title)}</h3>
          <p>${escapeHTML(service.description || "")}</p>
        </article>
      `;
    }).join("");

  } catch (error) {
    console.error("Could not load Magic Touch services:", error);
    // Original HTML cards remain visible if loading fails.
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
      }[character];
    });
  }
});
                   
