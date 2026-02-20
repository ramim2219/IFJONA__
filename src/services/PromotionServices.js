import api from "../api/api";

/* =========================
   Promotions API helpers
========================= */

const normalizeList = (res) => {
  const d = res?.data;

  if (Array.isArray(d?.data)) return d.data;
  if (Array.isArray(d)) return d;
  if (Array.isArray(d?.data?.data)) return d.data.data;

  return [];
};

/* =========================
   Categories normalize (copied from your CategoriesServices.js)
   (No need to change CategoriesServices.js)
========================= */
const normalizeCategoriesResponse = (response) => {
  let categoriesData = [];
  let paginationData = {};

  if (response?.data) {
    if (response.data.data) {
      if (Array.isArray(response.data.data)) {
        categoriesData = response.data.data;

        if (response.data.current_page) {
          paginationData = {
            current_page: response.data.current_page,
            per_page: response.data.per_page,
            total: response.data.total,
            last_page: response.data.last_page,
          };
        }
      } else if (response.data.data.data) {
        categoriesData = response.data.data.data;
        paginationData = response.data.data;
      }
    } else if (Array.isArray(response.data)) {
      categoriesData = response.data;
    }
  }

  return { categoriesData, paginationData };
};

// ✅ Dropdown friendly categories list
const fetchAllCategoriesListApi = async () => {
  const response = await api.get("/get-categories");
  const { categoriesData } = normalizeCategoriesResponse(response);
  return categoriesData;
};

export const PromotionServices = {
  // ===== Promotions =====
  async getPromotions() {
    const res = await api.get("/get-promotions");
    return normalizeList(res);
  },
  // ===== Categories (for Promotion dropdown) =====
  async getCategoriesForPromotion() {
    return fetchAllCategoriesListApi();
  },
};
