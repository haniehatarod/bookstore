import { useQuery } from "@tanstack/react-query";
import { getBooks } from "../../services/BooksApi";

export default function useBooks() {
  const { data:books, isLoading } = useQuery({
    queryKey: ["books"],
    queryFn: getBooks,
  });
  return {
    books,
    isLoading,
  };
}
