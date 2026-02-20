import api from "../api/CustomerApi";
import { getCustomerToken } from "../utils/CustomerAuth";

const authHeaders = () => {
  const token = getCustomerToken();
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const CartServices = {
  getCart: async () => {
    const res = await api.get("/cart", { headers: authHeaders() });
    return res?.data?.data ?? [];
  },

  add: async ({ product_id, product_info_id = null, quantity = 1 }) => {
    const res = await api.post(
      "/cart/add",
      { product_id, product_info_id, quantity },
      { headers: authHeaders() }
    );
    return res?.data;
  },

  update: async (cartRowId, quantity) => {
    const res = await api.put(
      `/cart/update/${cartRowId}`,
      { quantity },
      { headers: authHeaders() }
    );
    return res?.data;
  },

  remove: async (cartRowId) => {
    const res = await api.delete(`/cart/remove/${cartRowId}`, {
      headers: authHeaders(),
    });
    return res?.data;
  },
};
