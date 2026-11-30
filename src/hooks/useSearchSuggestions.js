import { useEffect, useState } from "react";
import searchAll from "../services/api/searchService";

const EMPTY_RESULTS = {
  categories: [],
  products: [],
  users: [],
  orders: [],
  errors: [],
};

function useSearchSuggestions(query) {
  const [state, setState] = useState({
    query: "",
    results: EMPTY_RESULTS,
    isLoading: false,
  });

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) return;

    let isActive = true;

    const timer = setTimeout(async () => {
      setState({
        query: trimmedQuery,
        results: EMPTY_RESULTS,
        isLoading: true,
      });

      try {
        const data = await searchAll(trimmedQuery);

        if (isActive) {
          setState({
            query: trimmedQuery,
            results: data,
            isLoading: false,
          });
        }
      } catch (error) {
        if (isActive) {
          setState({
            query: trimmedQuery,
            results: EMPTY_RESULTS,
            isLoading: false,
          });
          console.error("Search failed:", error);
        }
      }
    }, 350);

    return () => {
      isActive = false;
      clearTimeout(timer);
    };
  }, [query]);

  const isCurrentQuery = state.query === query.trim();

  const results = isCurrentQuery ? state.results : EMPTY_RESULTS;
  const isLoading = query.trim() !== "" && (!isCurrentQuery || state.isLoading);

  const hasResults =
    results.categories.length > 0 ||
    results.products.length > 0 ||
    results.users.length > 0 ||
    results.orders.length > 0;

  return {
    results,
    isLoading,
    hasResults,
    errors: results.errors,
  };
}

export default useSearchSuggestions;
