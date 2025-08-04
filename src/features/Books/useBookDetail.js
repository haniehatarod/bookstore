import { useQuery } from "@tanstack/react-query";
import { getBooksDetail } from "../../services/BooksApi";
import { useParams } from "react-router-dom";

export default function useBookDetail() {
  const { bookId } = useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["books", bookId],
    queryFn: () => getBooksDetail(bookId),
  });
  return {
    data,
    isLoading,
  };
}
