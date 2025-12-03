import { useState } from "react";
import { SearchContext } from "./SearchContext";

const SearchProvider = ({ children }: { children: React.ReactNode }) => {
  const [query, setQuery] = useState("");

  return (
    <SearchContext.Provider value={{ state: { query }, setQuery }}>
      {children}
    </SearchContext.Provider>
  );
};

export default SearchProvider;
