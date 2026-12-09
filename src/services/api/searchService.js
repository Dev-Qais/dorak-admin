
import axiosInstance from "./axiosInstance";

const SEARCH_LIMIT = 5;

async function searchAll(query) {
  const trimmedQuery = query.trim();

  const emptyResults = {
    categories: [],
    products: [],
    users: [],
    orders: [],
    eventRequests: [],
    errors: [],
  };

  if (!trimmedQuery) return emptyResults;

  const requests = [
    {
      key: "categories",
      request: () =>
        axiosInstance.get("/admin/categories", {
          params: { q: trimmedQuery, page: 1, limit: SEARCH_LIMIT },
        }),
    },
    {
      key: "products",
      request: () =>
        axiosInstance.get("/admin/products", {
          params: { q: trimmedQuery, page: 1, limit: SEARCH_LIMIT },
        }),
    },
    {
      key: "users",
      request: () =>
        axiosInstance.get("/admin/users", {
          params: { q: trimmedQuery, page: 1, limit: SEARCH_LIMIT },
        }),
    },
    {
      key: "orders",
      request: () =>
        axiosInstance.get("/admin/orders", {
          params: { q: trimmedQuery, page: 1, limit: SEARCH_LIMIT },
        }),
    },
    {
      key: "eventRequests",
      request: () =>
        axiosInstance.get("/admin/event-requests", {
          params: { q: trimmedQuery, page: 1, limit: SEARCH_LIMIT },
        }),
    },
  ];

  const results = await Promise.allSettled(
    requests.map(({ request }) => request()),
  );

  const searchResults = { ...emptyResults };

  results.forEach((result, index) => {
    const key = requests[index].key;

    if (result.status === "fulfilled") {
      searchResults[key] = result.value.data.items ?? [];
    } else {
      searchResults.errors.push(key);
    }
  });

  return searchResults;
}

export default searchAll;
