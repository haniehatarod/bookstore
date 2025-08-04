import React, { useState } from "react";

export default function useSearch(books=[]) {
  const [search, setSearch] = useState("");

  const results = books?.filter((book) =>
    `${book?.title || ""} ${book?.author || ""}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );
  function handleChange(e) {
    setSearch(e.target.value);
  }
  return {
    results,
    search,
    setSearch,
    handleChange,
  };
}
