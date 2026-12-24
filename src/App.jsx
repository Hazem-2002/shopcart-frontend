import { lazy, Suspense, useEffect } from "react";
import { useSelector } from "react-redux";
import { Routes, Route } from "react-router-dom";

import { ToastContainer } from "react-toastify";

const ProtectedRoute = lazy(
  () => import("./components/providers/ProtectedRoute.jsx"),
);
const AuthInitializer = lazy(
  () => import("./components/providers/AuthInitializer.jsx"),
);
const Layout = lazy(() => import("./layout/Layout.jsx"));
const Login = lazy(() => import("./pages/Login/Login.jsx"));
const Register = lazy(() => import("./pages/Register/Register.jsx"));
const Profile = lazy(() => import("./pages/Profile/Profile.jsx"));
const Home = lazy(() => import("./pages/Home/Home.jsx"));
const Shop = lazy(() => import("./pages/Shop/Shop.jsx"));
const Categories = lazy(() => import("./pages/Categories/Categories.jsx"));
const Subcategories = lazy(
  () => import("./pages/Subcategories/Subcategories.jsx"),
);
const Brands = lazy(() => import("./pages/Brands/Brands.jsx"));
const Product = lazy(() => import("./pages/Product/Product.jsx"));
const Wishlist = lazy(() => import("./pages/Wishlist/Wishlist.jsx"));
const Cart = lazy(() => import("./pages/Cart/Cart.jsx"));
const Checkout = lazy(() => import("./pages/Checkout/Checkout.jsx"));
const Order = lazy(() => import("./pages/Order/Order.jsx"));
const PaymentResult = lazy(
  () => import("./pages/PaymentResult/PaymentResult.jsx"),
);
const EmailVerification = lazy(
  () => import("./pages/EmailVerification/EmailVerification.jsx"),
);
const ForgotPassword = lazy(
  () => import("./pages/ForgotPassword/ForgotPassword.jsx"),
);
const ResetPasswordVerification = lazy(
  () =>
    import("./pages/ResetPasswordVerification/ResetPasswordVerification.jsx"),
);
const ResetPassword = lazy(
  () => import("./pages/ResetPassword/ResetPassword.jsx"),
);
const Contact = lazy(() => import("./pages/Contact/Contact.jsx"));

const App = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const { mode } = useSelector((state) => state.theme);

  useEffect(() => {
    // Update the theme in localStorage whenever it changes
    if (mode === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [mode]);

  return (
    <>
      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route element={<AuthInitializer />}>
            <Route path="/" element={<Layout />}>
              {/* Main Pages */}
              <Route index element={<Home />} />
              <Route path="shop" element={<Shop />} />
              <Route path="product/:id" element={<Product />} />
              <Route path="categories" element={<Categories />} />
              <Route
                path="categories/:id/subcategories"
                element={<Subcategories />}
              />
              <Route path="brands" element={<Brands />} />
              <Route path="blog" element={<></>} />
              <Route path="hot-deals" element={<></>} />

              {/* Support Pages */}
              <Route path="contact" element={<Contact />} />
              <Route path="about" element={<></>} />

              {/* Shopping Pages */}
              <Route
                element={<ProtectedRoute isAuthenticated={isAuthenticated} />}
              >
                <Route path="cart" element={<Cart />} />
                <Route path="wishlist" element={<Wishlist />} />
                <Route path="checkout" element={<Checkout />} />
                <Route path="orders" element={<Order />} />
                <Route path="profile" element={<Profile />} />
              </Route>

              {/* Payment Pages */}
              <Route path="payment/result" element={<PaymentResult />} />

              {/* Product Details */}
              <Route path="product/:productId" element={<></>} />
            </Route>
          </Route>

          {/* Authentication */}
          <Route path="/login" element={<Login />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route
            path="/reset-password/verify"
            element={<ResetPasswordVerification />}
          />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/register" element={<Register />} />
          <Route path="/email-verification" element={<EmailVerification />} />
        </Routes>
      </Suspense>

      <ToastContainer
        position="bottom-right"
        autoClose={3500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        pauseOnFocusLoss
        draggable
        rtl={false}
        theme={localStorage.getItem("theme") || "light"}
        limit={3}
      />
    </>
  );
};

export default App;
