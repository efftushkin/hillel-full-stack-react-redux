import { createSlice } from '@reduxjs/toolkit';

const initialState = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Moderator' },
];

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: {
      reducer: (state, action) => {
        state.push(action.payload);
      },
      prepare: (user) => ({
        payload: {
          id: Date.now(),
          ...user,
        },
      }),
    },
    removeUser: (state, action) => state.filter((user) => user.id !== action.payload),
  },
});

export const { addUser, removeUser } = usersSlice.actions;
export const selectUsers = (state) => state.users;

export default usersSlice.reducer;
