import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import AccountsPage from "./pages/AccountsPage";
import AddAccount from "./pages/AddAccount";
import EditAccount from "./pages/EditAccount";
import CategoryList from "./pages/CategoryList";
import AddCategory from "./pages/AddCategory";
import EditCategory from "./pages/EditCategory";
import TransactionList from "./pages/TransactionList";
import AddTransaction from "./pages/AddTransaction";
import EditTransaction from "./pages/EditTransaction";
import ProductList from "./pages/ProductList";
import ProductForm from "./pages/ProductForm";
import SaleList from "./pages/SaleList";
import SaleForm from "./pages/SaleForm";
import SaleDetails from "./pages/SaleDetails";

import ProtectedRoute from "./components/ProtectedRoute";
import MainLayout from "./layouts/MainLayout";
import Reports from "./pages/Reports";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROTECTED ROUTES WITH MAIN LAYOUT */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <MainLayout><Dashboard /></MainLayout>
            </ProtectedRoute>
          }
        />

        {/* ACCOUNTS */}
        <Route
          path="/accounts"
          element={
            <ProtectedRoute>
              <MainLayout><AccountsPage /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/accounts/new"
          element={
            <ProtectedRoute>
              <MainLayout><AddAccount /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/accounts/:id/edit"
          element={
            <ProtectedRoute>
              <MainLayout><EditAccount /></MainLayout>
            </ProtectedRoute>
          }
        />

        {/* CATEGORIES */}
        <Route
          path="/categories"
          element={
            <ProtectedRoute>
              <MainLayout><CategoryList /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/categories/new"
          element={
            <ProtectedRoute>
              <MainLayout><AddCategory /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/categories/:id/edit"
          element={
            <ProtectedRoute>
              <MainLayout><EditCategory /></MainLayout>
            </ProtectedRoute>
          }
        />

        {/* TRANSACTIONS */}
        <Route
          path="/transactions"
          element={
            <ProtectedRoute>
              <MainLayout><TransactionList /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/transactions/new"
          element={
            <ProtectedRoute>
              <MainLayout><AddTransaction /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/transactions/:id/edit"
          element={
            <ProtectedRoute>
              <MainLayout><EditTransaction /></MainLayout>
            </ProtectedRoute>
          }
        />

        {/* PRODUCTS */}
        <Route
          path="/products"
          element={
            <ProtectedRoute>
              <MainLayout><ProductList /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/products/new"
          element={
            <ProtectedRoute>
              <MainLayout><ProductForm /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/products/:id/edit"
          element={
            <ProtectedRoute>
              <MainLayout><ProductForm /></MainLayout>
            </ProtectedRoute>
          }
        />

        {/* SALES */}
        <Route
          path="/sales"
          element={
            <ProtectedRoute>
              <MainLayout><SaleList /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/sales/new"
          element={
            <ProtectedRoute>
              <MainLayout><SaleForm /></MainLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/sales/:id"
          element={
            <ProtectedRoute>
              <MainLayout><SaleDetails /></MainLayout>
            </ProtectedRoute>
          }
        />
        <Route path="/reports" element={
          <ProtectedRoute><MainLayout><Reports /></MainLayout>
          </ProtectedRoute>} />


      </Routes>
    </BrowserRouter>
  );
}
