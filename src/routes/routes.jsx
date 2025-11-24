import { Suspense, lazy } from 'react';
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import Loading from "../components/loading/loading";
import Products from '../pages/products/products.jsx';
import CheckoutForm from '../pages/checkout/checkout.jsx';
import Search from '../pages/search/search.jsx';
import OrderSuccess from '../pages/checkout/order.success.jsx';
import MyAccount from '../pages/my.account/my.account.jsx';
import NotFound from '../pages/auth/auth_error/notfound.jsx';
import Unauthorized from '../pages/auth/auth_error/unauthorized.jsx';
import AdminDashboard from '../pages/admin/AdminDashboard.jsx'; 
import AdminProductManager from '../pages/admin/AdminProductManager.jsx';

const Home = lazy(() => import('../pages/home/home.jsx'));
const Login = lazy(() => import('../pages/auth/login/login.jsx'));
const Register = lazy(() => import('../pages/auth/register/register.jsx'));
const RegistrationVerfication = lazy(() => import('../pages/auth/register/registration.verification.jsx'));
const RegistrationSuccessful = lazy(() => import('../pages/auth/register/registration.success.jsx'));

const getUser = () => JSON.parse(localStorage.getItem("user"));

const ProtectedRoute = ({ isAllowed, redirectPath = '/unauthorized', children }) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }
  return children ? children : <Outlet />;
};

function AppRoutes() {
  const user = getUser();

  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products/:category" element={<Products />} />
        <Route path="/search/:search" element={<Search />} />
        <Route path="*" element={<NotFound />} /> 
         <Route path="/unauthorized" element={<Unauthorized />} />
        <Route path="/auth/login" element={<Login />} />

        {/* Public-only routes */}
        <Route element={<ProtectedRoute isAllowed={!user?.token} />}>
          <Route path="/auth/register" element={<Register />} />
          <Route path="/auth/userRegistrationVerfication/:email" element={<RegistrationVerfication />} />
          <Route path="/auth/success-registration" element={<RegistrationSuccessful />} />
        </Route>

        {/* User-only routes */}
        <Route element={<ProtectedRoute isAllowed={user?.token && user?.roles.includes("ROLE_USER")} />}>
          <Route path="/order/checkout" element={<CheckoutForm />} />
          <Route path="/order/success" element={<OrderSuccess />} />
          <Route path="/my/account" element={<MyAccount />} />
        </Route>

        {/* Admin-only routes */}
        {/* <Route> */}
        <Route element={<ProtectedRoute isAllowed={user?.token && user?.roles.includes("ROLE_ADMIN")} />}>
          <Route path="/dashboard" element={<AdminDashboard />} />
          <Route path="/productMang" element={<AdminProductManager />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
