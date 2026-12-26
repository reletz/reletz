(() => {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)");
  const read = () => {
    try { return localStorage.getItem("theme"); } catch { return null; }
  };
  const save = (theme) => {
    try { localStorage.setItem("theme", theme); } catch {}
  };

  const saved = read();
  if (saved === "dark" || saved === "light") root.dataset.theme = saved;

  const current = () => root.dataset.theme || (system.matches ? "dark" : "light");

  const syncBrowserColor = () => {
    if (!root.dataset.theme) return;
    const color = current() === "dark" ? "#14181b" : "#ffffff";
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.content = color;
    });
  };
  syncBrowserColor();

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("theme");
    if (!button) return;
    const label = () => {
      button.textContent = current() === "dark" ? "Light mode" : "Dark mode";
    };
    label();
    button.hidden = false;
    button.addEventListener("click", () => {
      root.dataset.theme = current() === "dark" ? "light" : "dark";
      save(root.dataset.theme);
      syncBrowserColor();
      label();
    });
    system.addEventListener("change", label);
  });
})();
