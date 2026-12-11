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
import { fetchAddresses } from "../../features/addresses/thunks/fetchAddresses.js";

// Components
import AuthLoader from "../UI/AuthLoader/AuthLoader";

// utils
import { queueCartRequest } from "../../features/cart/utils/cartQueue.js";
import { queueWishlistRequest } from "../../features/wishlist/utils/wishlistQueue.js";
import { queueAddressRequest } from "../../features/addresses/utils/addressQueue.js";

export default function AuthInitializer() {
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(true);

  const { accessToken, user, CSRFToken } = useSelector((state) => state.auth);

  useEffect(() => {
    const initialize = async () => {
      try {
        await Promise.allSettled([
          dispatch(fetchCategories({ limit: 50 })).unwrap(),
          dispatch(
            fetchSubcategories({ limit: 50, sort: "createdAt" }),
          ).unwrap(),
          dispatch(fetchBrands({ limit: 50 })).unwrap(),
        ]);

        if (!accessToken || !CSRFToken) return;

        // Fetch current user only if not already available
        if (!user) {
          await dispatch(fetchCurrentUser()).unwrap();
        }

        // Fetch cart and wishlist and addresses in background
        await Promise.allSettled([
          queueCartRequest(() =>
            dispatch(
              fetchCart({ page: 1, limit: 50, sort: "createdAt" }),
            ).unwrap(),
          ),

          queueWishlistRequest(() =>
            dispatch(
              fetchWishlist({ page: 1, limit: 50, sort: "createdAt" }),
            ).unwrap(),
          ),

          queueAddressRequest(() => dispatch(fetchAddresses()).unwrap()),
        ]);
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
