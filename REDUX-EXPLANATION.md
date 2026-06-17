# Redux Toolkit Пояснення

Цей проєкт демонструє, як керувати спільним станом React-додатка за допомогою Redux Toolkit та React Redux.

## Навіщо Redux

Redux корисний, коли кілька компонентів мають читати або змінювати один і той самий стан. У цьому додатку таким станом є:

- список користувачів;
- налаштування теми.

Тимчасовий стан форми залишається локальним у компоненті, бо він потрібен лише `AddUserForm`.

## Архітектура

```text
Provider (Redux store)
  App
    Dashboard
      ThemeControls
        ThemeDisplay
      UserList
        AddUserForm
        UserCard
```

`Provider` передає Redux store всьому дереву компонентів. Компоненти не отримують глобальний стан через пропси, а читають його через селектори.

## Store

`src/redux/store.js` створює store через `configureStore`.

```js
export const store = configureStore({
  reducer: {
    users: usersReducer,
    theme: themeReducer,
  },
});
```

Публічна форма стану:

```js
{
  users: [],
  theme: {
    mode: 'light',
    primaryColor: '#646cff',
  },
}
```

## Users Slice

`src/redux/usersSlice.js` містить початкових користувачів, action creators і selector.

```js
dispatch(addUser({ name, email, role }));
dispatch(removeUser(userId));
const users = useSelector(selectUsers);
```

`addUser` генерує `id` у `prepare` за допомогою `Date.now()`.

## Theme Slice

`src/redux/themeSlice.js` керує режимом теми та основним кольором.

```js
dispatch(toggleTheme());
dispatch(updatePrimaryColor(color));
const theme = useSelector(selectTheme);
```

## Компоненти

- `ThemeControls` читає `theme` і dispatch-ить `toggleTheme` та `updatePrimaryColor`.
- `ThemeDisplay` читає `theme` напряму з Redux.
- `UserList` читає `users`.
- `AddUserForm` dispatch-ить `addUser`, але зберігає поля форми локально.
- `UserCard` отримує `user` як prop від списку, читає `theme` і dispatch-ить `removeUser`.

## Що перевірити

1. Початкові користувачі відображаються.
2. Додавання користувача оновлює список.
3. Видалення користувача прибирає картку.
4. Перемикання теми оновлює `ThemeDisplay`.
5. Зміна primary color оновлює кнопку, бейджі та рамки.
