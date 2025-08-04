import { useContext, useState } from "react";
import { createContext } from "react";

const FilterContext = createContext();
export default function FilterContextProvider({ children }) {
  const [filteredValue, setFilteredValue] = useState({
    genre: [],
    discount: [],
    rating: '',
  });
  function getFilter(filterValue) {
    setFilteredValue((prev) => ({ ...prev, ...filterValue }));
  }
  return (
    <FilterContext.Provider value={{ filteredValue, getFilter }}>
      {children}
    </FilterContext.Provider>
  );
}
export function useFilter() {
  return useContext(FilterContext);
}
