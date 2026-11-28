import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Outlet } from "react-router-dom";

// Thunks
import { fetchCurrentUser } from "../../features/auth/thunks/fetchCurrentUser";
import { fetchCart } from "../../features/cart/thunks/fetchCart";
import { fetchWishlist } from "../../features/wishlist/thunks/fetchWishlist.js";
import { logout } from "../../features/auth/thunks/logout.js";
import { fetchCategories } from "../../features/categories/thunks/fetchCategories.js";
import { fetchSubcategories } from "../../features/subcategories/thunks/fetchSubcategories";
import { fetchBrands } from "../../features/brands/thunks/fetchBrands.js";

// Components
import AuthLoader from "../UI/AuthLoader/AuthLoader";

export default function AuthInitializer() {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);

  const { accessToken, user, CSRFToken } = useSelector((state) => state.auth);

  useEffect(() => {
    const initialize = async () => {
      try {
        dispatch(fetchCategories({ limit: 50 }));
        dispatch(fetchSubcategories({ limit: 50, sort: "createdAt" }));
        dispatch(fetchBrands({ limit: 50 }));

        if (!accessToken || !CSRFToken) return;

        // Fetch current user only if not already available
        if (!user) {
          setLoading(true);
          await dispatch(fetchCurrentUser()).unwrap();
        }

        // Fetch cart and wishlist in background
        dispatch(fetchCart());
        dispatch(fetchWishlist());
      } catch (error) {
        console.error("Auth initialization failed:", error);
        dispatch(logout());
      } finally {
        setLoading(false);
      }
    };

    initialize();

    /* eslint-disable react-hooks/exhaustive-deps */
  }, []);

  if (loading) {
    return <AuthLoader />;
  }

  return <Outlet />;
}
