import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { authApi } from "./authApi";
import { categoryApi } from "./categoryApi";
import { productApi } from "./productApi";
import { orderApi } from "./orderApi";
import cartReducer from "./cartSlice";

import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

/* ---------------- Root Reducer ---------------- */
const rootReducer = combineReducers({
  cart: cartReducer,
  [authApi.reducerPath]: authApi.reducer,
  [categoryApi.reducerPath]: categoryApi.reducer,
  [productApi.reducerPath]: productApi.reducer,
  [orderApi.reducerPath]: orderApi.reducer,
});

/* ---------------- Persist Config ---------------- */
const persistConfig = {
  key: "root",
  storage,
  whitelist: ["cart"], 
};

/* ---------------- Persisted Reducer ---------------- */
const persistedReducer = persistReducer(persistConfig, rootReducer);

/* ---------------- Store ---------------- */
export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, 
    }).concat(
      authApi.middleware,
      categoryApi.middleware,
      productApi.middleware,
      orderApi.middleware
    ),
});


export const persistor = persistStore(store);