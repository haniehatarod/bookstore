import FullPage from "../../ui/Fullpage";
import Loader from "../../ui/Loader";
import styled from "styled-components";
import BooksItem from "./BooksItem";
import { GiBlackBook } from "react-icons/gi";
import useSearch from "../../hooks/useSearch";
import Search from "../../ui/Search";
import useBooks from "./useBooks";
import { useFilter } from "../../store/FilterContext";
const StyledBookList = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  margin-top: 2rem;
  gap: 1rem;
  @media (max-width: 480px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (min-width: 481px) and (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
`;
const StyledTopSec = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  form {
    flex: 1;
  }
`;
//main
export default function BookList() {
  const { filteredValue } = useFilter();
  const { books, isLoading } = useBooks();
  const isArray = Array.isArray(books) ? books : [];

  const { results, search, handleChange } = useSearch(isArray);

  if (isLoading) return <Loader />;

  const allBooks = search.trim() === "";
  const finalList = allBooks ? isArray : results;
  const filteredBooks = (finalList ?? []).filter((book) => {
    const { genre, rating } = filteredValue;

    const genreMatch =
      !genre ||
      genre.length === 0 ||
      genre.includes("All") ||
      (Array.isArray(genre)
        ? genre.includes(book.genre)
        : genre === book.genre);

    const ratingMatch =
      !rating || rating === "" || (rating === "4 to up" && book.rating >= 4);

    return genreMatch && ratingMatch;
  });

  return (
    <>
      <StyledTopSec>
        <Search onChange={handleChange} value={search} />
      </StyledTopSec>
      {filteredBooks?.length > 0 ? (
        <StyledBookList>
          {filteredBooks.map((book) => (
            <BooksItem book={book} key={book.id} />
          ))}
        </StyledBookList>
      ) : (
        <FullPage>
          <span>
            <GiBlackBook size={60} fill={`var(--color-sky-900)`} />
          </span>
          <p style={{ color: "var(--color-sky-900)" }}>Not Found :)</p>
        </FullPage>
      )}
    </>
  );
}
