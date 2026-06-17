# React Redux Toolkit - Educational Project

This project demonstrates how to manage shared React application state with Redux Toolkit and React Redux.

## What You Will Learn

- How to configure a Redux store with `configureStore`
- How to create state slices with `createSlice`
- How to expose actions and selectors from slices
- How to connect React to Redux with `<Provider>`
- How to read state with `useSelector`
- How to update state with `useDispatch`
- Which state should stay local in a component

## Project Structure

```text
src/
├── redux/
│   ├── store.js          # Redux store configuration
│   ├── usersSlice.js     # Users state, actions, selectors
│   └── themeSlice.js     # Theme state, actions, selectors
├── components/
│   ├── Dashboard.jsx
│   ├── ThemeControls.jsx
│   ├── ThemeDisplay.jsx
│   ├── UserList.jsx
│   ├── AddUserForm.jsx
│   └── UserCard.jsx
├── App.jsx
└── main.jsx
```

## State Shape

```js
{
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
  ],
  theme: {
    mode: 'light',
    primaryColor: '#646cff',
  },
}
```

## Redux Store

The app store lives in `src/redux/store.js`.

```js
import { configureStore } from '@reduxjs/toolkit';
import usersReducer from './usersSlice';
import themeReducer from './themeSlice';

export const store = configureStore({
  reducer: {
    users: usersReducer,
    theme: themeReducer,
  },
});
```

## Slices

The users slice owns the list of users.

```js
export const { addUser, removeUser } = usersSlice.actions;
export const selectUsers = (state) => state.users;
```

The theme slice owns theme settings.

```js
export const { toggleTheme, updatePrimaryColor } = themeSlice.actions;
export const selectTheme = (state) => state.theme;
```

## React Redux Integration

`main.jsx` wraps the app in the React Redux provider.

```jsx
<Provider store={store}>
  <App />
</Provider>
```

Components read Redux state with selectors.

```jsx
const users = useSelector(selectUsers);
const theme = useSelector(selectTheme);
```

Components update Redux state by dispatching actions.

```jsx
const dispatch = useDispatch();

dispatch(addUser(formData));
dispatch(removeUser(user.id));
dispatch(toggleTheme());
dispatch(updatePrimaryColor(color));
```

## Local State vs Redux State

Redux is used for shared application state:

- `users`
- `theme`

Local component state is still used for temporary UI state:

- `AddUserForm` keeps `name`, `email`, and `role` input values in `useState`

This keeps Redux focused on state that multiple components need.

## Available Scripts

```bash
npm.cmd run dev
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

Use `npm.cmd` on Windows PowerShell if `npm.ps1` is blocked by execution policy.

## Manual Test Checklist

1. The initial user list renders.
2. A new user can be added from the form.
3. A user can be removed from a card.
4. The theme mode toggles between light and dark.
5. The primary color picker updates buttons, badges, and theme display.
