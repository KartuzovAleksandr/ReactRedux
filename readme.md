Простое приложение заказа продуктов (id, название, цена, кол-во, сумма). Реализовано на React + Redux Toolkit, сборка через Vite.

## Быстрый старт

1. npm install  
2. npm run dev  
3. Откройте http://localhost:5173

---

## Структура проекта

- package.json — зависимости и скрипты (dev/build/preview).  
- index.html — точка монтирования приложения.  
- vite.config.js — конфигурация Vite с плагином React.  
- src/main.jsx — точка входа: рендер React, обёртка Provider для Redux.  
- src/features/Store.js — конфигурация Redux store (configureStore).  
- src/features/cartSlice.js — Redux slice (createSlice) с состоянием продуктов и корзины, action-creator'ами и reducer'ом.  
- src/App.jsx — корневой компонент, включает ProductList и Cart.  
- src/index.css — базовые стили.  
- src/components/ProductList.jsx — список доступных продуктов.  
- src/components/ProductItem.jsx — карточка продукта с кнопкой "Добавить".  
- src/components/Cart.jsx — отображение корзины, общий итог и управление корзиной.  
- src/components/CartItem.jsx — строка товара в корзине с кол-вом и суммой.

---

## Описание состояния и действий (cartSlice)

Initial state (в cartSlice.js):
- products: массив доступных товаров [{ id, name, price }, ...].  
- cart: объект-словарь { [productId]: { id, name, price, qty } }.

Actions / reducers (созданы через createSlice):
- addToCart({ id }) — добавить товар (если есть в корзине — увеличить qty на 1).  
- removeFromCart({ id }) — удалить товар из корзины полностью.  
- increaseQty({ id }) — увеличить qty на 1.  
- decreaseQty({ id }) — уменьшить qty на 1 (если qty <= 0 — удалить).  
- setQty({ id, qty }) — установить конкретное количество (qty <= 0 → удалить).  
- clearCart() — очистить корзину.

Используемые возможности Redux Toolkit:
- createSlice + immer — писать "мутабельный" код внутри reducers безопасно.
- configureStore — собрать store с reducer'ом cart.

---

## Используемые хуки и функции Redux в проекте

- Provider (react-redux) — src/main.jsx: оборачивает приложение, предоставляет store.  
- configureStore (@reduxjs/toolkit) — src/store.js: создаёт store.  
- createSlice (@reduxjs/toolkit) — src/features/cartSlice.js: описывает state и reducers; генерирует action creators.  
- useSelector (react-redux) — использован в компонентах для чтения state:
  - ProductList.jsx — чтение state.cart.products.  
  - Cart.jsx — чтение state.cart.cart.
- useDispatch (react-redux) — использован в компонентах для отправки action'ов:
  - ProductItem.jsx — dispatch(addToCart({ id })).  
  - Cart.jsx — dispatch(increaseQty / decreaseQty / setQty / removeFromCart / clearCart).

---

## Поток действий (диаграмма в Mermaid mmd)

```mmd
flowchart TD
  UI_ProductList["UI: ProductList / ProductItem"] -->|click 'Добавить'| Action_Add[/"Action: addToCart({id})"/]
  UI_Cart["UI: Cart / CartItem"] -->|click '+'| Action_Inc[/"Action: increaseQty({id})"/]
  UI_Cart -->|click '-'| Action_Dec[/"Action: decreaseQty({id})"/]
  UI_Cart -->|change input| Action_Set[/"Action: setQty({id, qty})"/]
  UI_Cart -->|click 'Удалить'| Action_Remove[/"Action: removeFromCart({id})"/]
  UI_Cart -->|click 'Очистить'| Action_Clear[/"Action: clearCart()"/]

  subgraph Redux
    Dispatcher[/"RTK: dispatch()"/] --> Reducer[/"cartSlice.reducer (immer)"/]
    Reducer --> Store["Store: state.cart"]
  end

  Action_Add --> Dispatcher
  Action_Inc --> Dispatcher
  Action_Dec --> Dispatcher
  Action_Set --> Dispatcher
  Action_Remove --> Dispatcher
  Action_Clear --> Dispatcher

  Store --> UI_ProductList
  Store --> UI_Cart

  note right of Reducer
    Reducers mutate state.cart:
    - addToCart: create/increment item
    - increaseQty / decreaseQty / setQty / removeFromCart / clearCart
  end
```

---

## Пример последовательности (пользователь добавляет товар)

1. Пользователь нажимает "Добавить" на ProductItem.  
2. Компонент посылает диспетчеру addToCart({ id }).  
3. RTK dispatch вызывает reducer cartSlice, который добавляет/увеличивает запись в state.cart.  
4. Компоненты, использующие useSelector на state.cart, получают обновлённый state и перерисовываются 
— Cart показывает товар и пересчитанную сумму.

---

## Замечания и возможные улучшения

- Сейчас список products хранится в initialState; можно загружать с API (thunk/RTK Query или fetch).  
- Валидация ввода qty (min 1) уже частично сделана, можно добавить UX-ограничения.  
- Для больших приложений можно нормализовать состояние и добавить селекторы (createSelector) для оптимизации.