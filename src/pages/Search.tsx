import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import AnimeCard from "@/components/shared/AnimeCard";
import { PaginationComponent } from "@/components/shared/PaginationComponent";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

import "@/App.css";

import type { RootState, AppDispatch } from "@/store";
import {
  setQuery,
  setPage,
  fetchListAnime,
  setLimit,
} from "@/reducer/searchSlice";
import { useDebouncedValue } from "@/hooks/useDebounce";

const Search = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { query, page, listAnime, totalPages, loading, limit } = useSelector(
    (state: RootState) => state.search
  );

  const debouncedQuery = useDebouncedValue(query, 250);

  useEffect(() => {
    if (debouncedQuery.trim()) {
      dispatch(fetchListAnime({ query: debouncedQuery, page: 1, limit }));
    } else {
      dispatch(fetchListAnime({ query: debouncedQuery, page, limit }));
    }
  }, [debouncedQuery, page, limit, dispatch]);
  return (
    <>
      <div className="p-4 max-w-4xl mx-auto flex-col items-start justify-start">
        <h1 className="text-xl font-semibold mb-2">List Anime</h1>
        <Input
          type="text"
          value={query}
          onChange={(e) => {
            dispatch(setPage(1));
            dispatch(setQuery(e.target.value));
          }}
          placeholder="Search..."
          className="border p-2 w-full mb-4 h-12 rounded"
        />

        {loading && (
          <div className="flex items-center justify-center gap-2 h-20">
            <Spinner />
            Loading...
          </div>
        )}

        {!loading && listAnime.length === 0 && query && (
          <p className="h-96">No listAnime found.</p>
        )}

        <ul className="grid grid-cols-2 gap-4">
          {listAnime.map((item) => (
            <li key={item.mal_id} className="col-span-1">
              <Link to={`/${item.mal_id}`}>
                <AnimeCard data={item} />
              </Link>
            </li>
          ))}
        </ul>

        <PaginationComponent
          onPageChange={(naePage) => dispatch(setPage(naePage))}
          pageIndex={page}
          totalRows={totalPages}
          pageSize={limit}
          onPageSizeChange={(newLimit) =>
            dispatch(setLimit(newLimit), dispatch(setPage(1)))
          }
        />
      </div>
    </>
  );
};

export default Search;
