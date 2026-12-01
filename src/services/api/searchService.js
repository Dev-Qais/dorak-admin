import axiosInstance from "./axiosInstance";

const SEARCH_LIMIT = 5;

async function searchAll(query) {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) {
    return {
      categories: [],
      products: [],
      users: [],
      orders: [],
      errors: [],
    };
  }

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
  ];

  const results = await Promise.allSettled(
    requests.map(({ request }) => request()),
  );

  const searchResults = {
    categories: [],
    products: [],
    users: [],
    orders: [],
    errors: [],
  };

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
