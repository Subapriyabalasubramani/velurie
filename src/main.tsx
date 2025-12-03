import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles/globals.css";
import { CartProvider } from "./context/cart/CartProvider";
import { AuthProvider } from "./context/auth/AuthProvider";
import  SearchProvider from "./context/search/SearchProvider";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <CartProvider>
      <AuthProvider>
        <SearchProvider>
          <App />
        </SearchProvider>
      </AuthProvider>
    </CartProvider>
  </React.StrictMode>
);
