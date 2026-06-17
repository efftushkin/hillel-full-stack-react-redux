import { memo } from 'react';
import UserList from './UserList';
import ThemeControls from './ThemeControls';
import './Dashboard.css';

/**
 * Dashboard Component (Level 1)
 *
 * This is the top-level component that does not directly use Redux,
 * but contains child components that do.
 * It demonstrates how Redux allows shared state without prop drilling.
 */
const Dashboard = memo(() => {
  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>React Redux Demo Dashboard</h1>
        <p>Demonstrating Redux Toolkit with multi-level component architecture</p>
      </header>

      <div className="dashboard-content">
        {/* Level 2 components that read from Redux */}
        <ThemeControls />
        <UserList />
      </div>

      <footer className="dashboard-info">
        <p>
          Notice: Dashboard does not pass global state down through props.
          Shared data flows through Redux.
        </p>
      </footer>
    </div>
  );
});

Dashboard.displayName = 'Dashboard';

export default Dashboard;
