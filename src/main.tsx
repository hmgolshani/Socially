import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "@/App.tsx";
import { BrowserRouter } from "react-router";
import { ThemeProvider } from "@/components/ThemeProvider.tsx";
import ScrollRestoration from "@/components/ScrollRestoration.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";

const queryClient = new QueryClient(
  {defaultOptions:{
    queries:{
      retry:1,
      staleTime:60_000,
}

}}
);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="system" storageKey="socially-theme">
        <BrowserRouter>
          <ScrollRestoration />
          <App />
          <Toaster position="bottom-left"/>
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  </StrictMode>,
);
