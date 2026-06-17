import { memo } from 'react';
import { useSelector } from 'react-redux';
import { selectTheme } from '../redux/themeSlice';
import './ThemeDisplay.css';

/**
 * ThemeDisplay Component (Level 3)
 *
 * This deeply nested component reads theme data directly
 * from the Redux store without prop drilling.
 */
const ThemeDisplay = memo(() => {
  const theme = useSelector(selectTheme);

  return (
    <div
      className="theme-display"
      style={{
        backgroundColor: theme.mode === 'light' ? '#f0f0f0' : '#2a2a2a',
        color: theme.mode === 'light' ? '#333' : '#f0f0f0',
        borderColor: theme.primaryColor,
      }}
    >
      <h3>Current Theme Info (Level 3 Component)</h3>
      <div className="theme-info">
        <div className="info-row">
          <span className="label">Mode:</span>
          <span className="value">{theme.mode}</span>
        </div>
        <div className="info-row">
          <span className="label">Primary Color:</span>
          <span
            className="value color-badge"
            style={{ backgroundColor: theme.primaryColor }}
          >
            {theme.primaryColor}
          </span>
        </div>
      </div>
      <p className="info-note">
        This component is 3 levels deep but reads from Redux directly.
      </p>
    </div>
  );
});

ThemeDisplay.displayName = 'ThemeDisplay';

export default ThemeDisplay;
