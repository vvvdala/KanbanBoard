import { createContext, StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import AuthStore from "./store/authStore.js";
import BoardStore from "./store/boardStore.js";

const authStore = new AuthStore();
const boardStore = new BoardStore();
export const Context = createContext({
  authStore,
  boardStore,
});

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Context.Provider value={{ authStore, boardStore }}>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </Context.Provider>
  </StrictMode>,
);
