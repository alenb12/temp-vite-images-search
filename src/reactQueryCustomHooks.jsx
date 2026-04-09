import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import customFetch from "./utils";

export const useFetchTasks = (queryText) => {
  const apiKey = import.meta.env.VITE_API_KEY;

  const result = useQuery({
    queryKey: ["images", queryText],
    queryFn: async () => {
      const data = await customFetch.get(
        `/search/photos?client_id=${apiKey}&query=${queryText}`,
      );
      return data;
    },
  });
  return {
    isLoading: result.isLoading,
    isError: result.isError,
    data: result.data,
  };
};
