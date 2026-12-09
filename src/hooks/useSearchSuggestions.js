
import { useEffect, useState } from "react";
import searchAll from "../services/api/searchService";

const EMPTY_RESULTS = {
  categories: [],
  products: [],
  users: [],
  orders: [],
  eventRequests: [],
  errors: [],
};

function useSearchSuggestions(query) {
  const [state, setState] = useState({
    query: "",
    results: EMPTY_RESULTS,
    isLoading: false,
    isError: false,
  });

  useEffect(() => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      setState({
        query: "",
        results: EMPTY_RESULTS,
        isLoading: false,
        isError: false,
      });
      return;
    }

    let isActive = true;

    const timer = setTimeout(async () => {
      setState((previous) => ({
        ...previous,
        query: trimmedQuery,
        isLoading: true,
        isError: false,
      }));

      try {
        const data = await searchAll(trimmedQuery);

        if (isActive) {
          setState({
            query: trimmedQuery,
            results: data,
            isLoading: false,
            isError: data.errors.length === 5,
          });
        }
      } catch (error) {
        if (isActive) {
          setState({
            query: trimmedQuery,
            results: EMPTY_RESULTS,
            isLoading: false,
            isError: true,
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

  const isLoading =
    query.trim() !== "" && (!isCurrentQuery || state.isLoading);

  const hasResults = [
    "categories",
    "products",
    "users",
    "orders",
    "eventRequests",
  ].some((key) => results[key].length > 0);

  return {
    results,
    isLoading,
    hasResults,
    errors: results.errors,
    isError: isCurrentQuery && state.isError,
  };
}

export default useSearchSuggestions;
