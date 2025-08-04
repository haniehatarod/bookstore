import { BrowserRouter, Route, Routes } from "react-router-dom";
import GlobalStyles from "./styles/GlobalStyles";
import AppLayout from "./ui/AppLayout";
import AccountLayout from "./ui/AccountLayout";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Books from "./pages/Books";
import Book from "./pages/Book";
import Orders from "./pages/Orders";
import Order from "./pages/Order";
import Cart from "./pages/Cart";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Protected from "./ui/Protected";
import Contact from "./pages/Contact";
import FilterContextProvider from "./store/FilterContext";
import NotFound from "./ui/NotFound";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 0,
    },
  },
});
export default function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <ReactQueryDevtools initialIsOpen={false} />
        <Toaster position="top-center" richColors />
        <GlobalStyles />
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <FilterContextProvider>
                  <AppLayout />
                </FilterContextProvider>
              }
            >
              <Route index element={<Books />} />
              <Route path="books/:bookId" element={<Book />} />
              <Route element={<Protected />}>
                <Route path="orders" element={<Orders />} />
                <Route path="orders/:orderId" element={<Order />} />
                <Route path="cart" element={<Cart />} />
              </Route>
              <Route path="contact" element={<Contact />} />
            </Route>
            <Route path="account" element={<AccountLayout />}>
              <Route index element={<Login />} />
              <Route path="signup" element={<SignUp />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </>
  );
}
