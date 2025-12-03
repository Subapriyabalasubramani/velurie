import { createContext } from "react";

interface SearchState {
  query: string;
}

interface SearchContextProps {
  state: SearchState;
  setQuery: (value: string) => void;
}

export const SearchContext = createContext<SearchContextProps>({
  state: { query: "" },
  setQuery: () => {}
});
