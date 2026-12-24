export function ThemeInit() {
  return (
    <script dangerouslySetInnerHTML={{ __html: `
      try {
        const theme = localStorage.getItem("hr-theme");
        if (theme === "light" || theme === "dark") document.documentElement.dataset.theme = theme;
      } catch {}
    ` }} />
  );
}
