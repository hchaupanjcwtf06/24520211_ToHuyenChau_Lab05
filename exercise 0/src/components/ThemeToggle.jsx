import { memo, Profiler } from 'react';
import { useAppDispatch } from '../context/useAppContext.js';
import { actionTypes } from '../state/initialState.js';
import { reportThemeRender } from '../lib/reportThemeRender.js';

// A dispatch-only consumer: CSS follows dataset.theme without subscribing here.
export const ThemeToggle = memo(function ThemeToggle() {
  const dispatch = useAppDispatch();
  return (
    <Profiler id="ThemeToggle" onRender={reportThemeRender}>
    <button
      className="theme-toggle"
      type="button"
      onClick={() => dispatch({ type: actionTypes.TOGGLE_THEME })}
      aria-label="Đổi giao diện sáng/tối"
      title="Đổi giao diện sáng/tối"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="8" />
        <path d="M12 4v16M12 4a8 8 0 0 1 0 16" fill="currentColor" />
      </svg>
      <span>Giao diện</span>
    </button>
    </Profiler>
  );
});
