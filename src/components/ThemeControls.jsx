import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectTheme, toggleTheme, updatePrimaryColor } from '../redux/themeSlice';
import ThemeDisplay from './ThemeDisplay';
import './ThemeControls.css';

/**
 * ThemeControls Component (Level 2)
 *
 * This component demonstrates:
 * - Using Redux selectors to access global state
 * - Dispatching actions to update theme settings
 * - React.memo optimization to prevent unnecessary re-renders
 */
const ThemeControls = memo(() => {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  const handleColorChange = (e) => {
    dispatch(updatePrimaryColor(e.target.value));
  };

  return (
    <div className="theme-controls">
      <h2>Theme Settings</h2>

      <div className="controls-grid">
        <div className="control-group">
          <label>Current Mode:</label>
          <button
            onClick={() => dispatch(toggleTheme())}
            className="theme-toggle-btn"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {theme.mode === 'light' ? 'Switch to Dark' : 'Switch to Light'}
          </button>
        </div>

        <div className="control-group">
          <label htmlFor="color-picker">Primary Color:</label>
          <div className="color-input-wrapper">
            <input
              id="color-picker"
              type="color"
              value={theme.primaryColor}
              onChange={handleColorChange}
              className="color-picker"
            />
            <span className="color-value">{theme.primaryColor}</span>
          </div>
        </div>
      </div>

      {/* Level 3 component - nested even deeper */}
      <ThemeDisplay />
    </div>
  );
});

ThemeControls.displayName = 'ThemeControls';

export default ThemeControls;
