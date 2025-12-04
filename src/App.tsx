import { type FC } from "react";
import Login from "./pages/Login";
import { Toaster } from "react-hot-toast";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import BookList from "./pages/BookList";
import AppLayout from "./components/AppLayout";
import ProtectedRoute from "./components/ProtectedRoute";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import BookDetail from "./pages/BookDetail";
import { Provider } from "react-redux";
import { store } from "./store/store";
import "./styles/App.scss";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

const App: FC = () => {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route
              element={
                <ProtectedRoute>
                  <AppLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate replace to="books" />} />
              <Route path="books" element={<BookList />} />
              <Route path="book/:bookId" element={<BookDetail />} />
            </Route>

            <Route path="login" element={<Login />} />
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: "#1f1f1f",
              color: "#dcdcdc",
            },
          }}
        />
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
