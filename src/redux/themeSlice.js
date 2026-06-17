import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  mode: 'light',
  primaryColor: '#646cff',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
    updatePrimaryColor: (state, action) => {
      state.primaryColor = action.payload;
    },
  },
});

export const { toggleTheme, updatePrimaryColor } = themeSlice.actions;
export const selectTheme = (state) => state.theme;

export default themeSlice.reducer;
