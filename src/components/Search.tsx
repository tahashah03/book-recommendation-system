import { useState, useEffect, type FC } from "react";
import { IconSearch } from "@tabler/icons-react";
import "../styles/Search.scss";

interface SearchProps {
  onSearch: (value: string) => void;
}

const Search: FC<SearchProps> = ({ onSearch }) => {
  const [searchValue, setSearchValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchValue);
    }, 200);

    return () => clearTimeout(timer);
  }, [searchValue, onSearch]);

  return (
    <div className="search">
      <div className="search__container">
        <input
          id="search-books"
          placeholder="Search by title or author"
          className="search__input"
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          aria-label="Search books by title or author"
        />
        <IconSearch aria-hidden="true" />
      </div>
    </div>
  );
};

export default Search;
