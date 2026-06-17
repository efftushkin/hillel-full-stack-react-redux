import { memo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addUser } from '../redux/usersSlice';
import './AddUserForm.css';

/**
 * AddUserForm Component (Level 3)
 *
 * This component demonstrates:
 * - Dispatching a Redux action to add a user
 * - Managing local form state with useState
 * - Combining local and global state
 */
const AddUserForm = memo(() => {
  const dispatch = useDispatch();

  // Local state for form inputs
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: 'User',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Please fill in all fields');
      return;
    }

    // Add user through Redux
    dispatch(addUser(formData));

    // Reset form
    setFormData({
      name: '',
      email: '',
      role: 'User',
    });
  };

  return (
    <form className="add-user-form" onSubmit={handleSubmit}>
      <h3>Add New User</h3>

      <div className="form-grid">
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter email"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Role:</label>
          <select
            id="role"
            name="role"
            value={formData.role}
            onChange={handleChange}
          >
            <option value="User">User</option>
            <option value="Moderator">Moderator</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
      </div>

      <button type="submit" className="submit-btn">
        Add User
      </button>
    </form>
  );
});

AddUserForm.displayName = 'AddUserForm';

export default AddUserForm;
