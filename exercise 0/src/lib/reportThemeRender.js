/** Opt-in developer evidence: open /?profile=1 with the Vite dev server. */
export function reportThemeRender(id, phase) {
  if (import.meta.env.DEV && new URLSearchParams(window.location.search).get('profile') === '1') {
    console.info(`[React Profiler] ${id}: ${phase}`);
  }
}
