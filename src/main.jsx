// ------------------------------------------------------------- Create a client instance -------------------------------------------------------------

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.jsx";
import "./index.css";
import store, { persistor } from "./store/store.js";
import { PersistGate } from "redux-persist/lib/integration/react";
import { Toaster } from "react-hot-toast";

// ------------------------------------------------------------- Create a client instance -------------------------------------------------------------
const queryClient = new QueryClient();
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <QueryClientProvider client={queryClient}>
          <App />
          <Toaster position="top-right" reverseOrder={false} />
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
