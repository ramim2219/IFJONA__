import api from "../api/CustomerApi";
import { getCustomerToken } from "../utils/CustomerAuth";

const authHeaders = () => {
  const token = getCustomerToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const WishlistServices = {
  // GET /api/wishlist
  getWishlist: async () => {
    const res = await api.get("/wishlist", { headers: authHeaders() });
    return res?.data?.data ?? [];
  },

  // POST /api/wishlist/add
  add: async ({ product_id, product_info_id = null }) => {
    const res = await api.post(
      "/wishlist/add",
      { product_id, product_info_id },
      { headers: authHeaders() }
    );
    return res?.data;
  },

  // DELETE /api/wishlist/remove/{id}
  remove: async (wishlistRowId) => {
    const res = await api.delete(`/wishlist/remove/${wishlistRowId}`, {
      headers: authHeaders(),
    });
    return res?.data;
  },

  // POST /api/wishlist/toggle
  toggle: async ({ product_id, product_info_id = null }) => {
    const res = await api.post(
      "/wishlist/toggle",
      { product_id, product_info_id },
      { headers: authHeaders() }
    );
    return res?.data;
  },
};