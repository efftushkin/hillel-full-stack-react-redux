import { memo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectTheme } from '../redux/themeSlice';
import { removeUser } from '../redux/usersSlice';
import './UserCard.css';

/**
 * UserCard Component (Level 3)
 *
 * This component:
 * - Receives user data as a prop (normal React pattern)
 * - Dispatches Redux actions for user updates
 * - Reads theme data from Redux for role colors
 */
const UserCard = memo(({ user }) => {
  const dispatch = useDispatch();
  const theme = useSelector(selectTheme);

  const handleRemove = () => {
    if (window.confirm(`Remove user ${user.name}?`)) {
      dispatch(removeUser(user.id));
    }
  };

  // Get role color based on role (for User role we use primaryColor from theme)
  const getRoleColor = (role) => {
    const predefinedRoleColors = {
      Admin: '#ff6b6b',
      Moderator: '#4ecdc4',
    };
    return predefinedRoleColors[role] || theme.primaryColor;
  };

  return (
    <div
      className="user-card"
      style={{
        borderLeftColor: getRoleColor(user.role),
      }}
    >
      <div className="user-header">
        <h3>{user.name}</h3>
        <span
          className="role-badge"
          style={{ backgroundColor: getRoleColor(user.role) }}
        >
          {user.role}
        </span>
      </div>

      <div className="user-info">
        <p className="user-email">
          Email: {user.email}
        </p>
        <p className="user-id">
          ID: {user.id}
        </p>
      </div>

      <button
        onClick={handleRemove}
        className="remove-btn"
        aria-label={`Remove ${user.name}`}
      >
        Remove
      </button>
    </div>
  );
});

UserCard.displayName = 'UserCard';

export default UserCard;
