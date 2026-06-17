import { memo } from 'react';
import { useSelector } from 'react-redux';
import { selectUsers } from '../redux/usersSlice';
import UserCard from './UserCard';
import AddUserForm from './AddUserForm';
import './UserList.css';

/**
 * UserList Component (Level 2)
 *
 * Demonstrates:
 * - Accessing users array from Redux
 * - Rendering a list of child components
 * - Avoiding prop drilling for global state
 */
const UserList = memo(() => {
  const users = useSelector(selectUsers);

  return (
    <div className="user-list">
      <h2>Users Management</h2>

      {/* Level 3 component - Add user form */}
      <AddUserForm />

      <div className="users-count">
        Total Users: <strong>{users.length}</strong>
      </div>

      <div className="users-grid">
        {users.map((user) => (
          /* Level 3 component - User card */
          <UserCard key={user.id} user={user} />
        ))}
      </div>

      {users.length === 0 && (
        <div className="empty-state">
          <p>No users available. Add your first user!</p>
        </div>
      )}
    </div>
  );
});

UserList.displayName = 'UserList';

export default UserList;
