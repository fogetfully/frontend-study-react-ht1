import { Navigate, Route, Routes } from "react-router";
import TodosPage from "./pages/TodosPage";

import ProductDetailPage from "./pages/ProductsDetailPage";
import ProductsPage from "./pages/ProductsPage";
import { LoginPage } from "./pages/LoginPage";
import { PayPage } from "./pages/PayPage";

import { DefaultLayout } from "./DefaultLayout";
import { AuthLayout } from "./AuthLayout";

export type Task = {
  id: string;
  title: string;
  done: boolean;
}

export default function App() {

  return (
    <div>
      <Routes>

        <Route element={<DefaultLayout />}>
          <Route path={"/"} element={<Navigate to="/todos" replace />} />
          <Route path={'/todos'} element={<TodosPage />} />
          <Route path={'/products'} element={<ProductsPage />} />
          <Route path={'/products/:id'} element={<ProductDetailPage />} />
          <Route path={'/pay'} element={<PayPage />} />

          <Route path={'*'} element={<h2>Not found!</h2>} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path={"/login"} element={<LoginPage/>} />
          <Route path={"/register"} element={<h2>Для регистрации</h2>} />
        </Route>

      </Routes>
    </div>
  );

}
