import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Dashboard from './pages/admin/Dashboard.jsx';
import Products from './pages/admin/Products.jsx';
import Cashiers from './pages/admin/Cashiers.jsx';
import POS from './pages/cashier/POS.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import Categories from './pages/admin/Categories.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}><Dashboard /></ProtectedRoute>
      } />
      <Route path="/admin/products" element={
        <ProtectedRoute allowedRoles={['admin']}><Products /></ProtectedRoute>
      } />
      <Route path="/admin/cashiers" element={
        <ProtectedRoute allowedRoles={['admin']}><Cashiers /></ProtectedRoute>
      } />
      <Route path="/admin/categories" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <Categories />
        </ProtectedRoute>
      } />

      <Route path="/cashier/pos" element={
        <ProtectedRoute allowedRoles={['cashier', 'admin']}><POS /></ProtectedRoute>
      } />

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
