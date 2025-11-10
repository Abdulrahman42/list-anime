/* eslint-disable @typescript-eslint/no-explicit-any */
import type { AnimeType } from "@/type";
import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import axios from "axios";

type SearchState = {
  query: string;
  page: number;
  listAnime: AnimeType[];
  totalPages: number;
  limit: number;
  loading: boolean;
  error: string | null;
  abortController: AbortController | null;
};

const initialState: SearchState = {
  query: "",
  page: 1,
  listAnime: [],
  totalPages: 1,
  limit: 10,
  loading: false,
  error: null,
  abortController: null,
};

export const fetchListAnime = createAsyncThunk<
  { data: AnimeType[]; totalPages: number },
  { query: string; page: number; limit: number },
  { state: { search: SearchState } }
>(
  "search/fetchListAnime",
  async ({ query, page, limit }, { getState, dispatch, rejectWithValue }) => {
    const state = getState().search;

    if (state.abortController) {
      state.abortController.abort();
    }

    const controller = new AbortController();
    dispatch(setAbortController(controller));

    try {
      const res = await axios.get("https://api.jikan.moe/v4/anime", {
        params: { q: query, page, limit },
        signal: controller.signal,
      });

      return {
        data: res.data.data,
        totalPages: res.data.pagination.last_visible_page,
      };
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
    setLimit(state, action: PayloadAction<number>) {
      state.limit = action.payload;
    },
    setAbortController(state, action: PayloadAction<AbortController | null>) {
      state.abortController = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchListAnime.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchListAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.listAnime = action.payload.data;
        state.totalPages = action.payload.totalPages;
        state.abortController = null;
      })
      .addCase(fetchListAnime.rejected, (state, action) => {
        if (action.payload !== "Request aborted") {
          state.loading = false;
          state.error = action.payload as string;
        }
        state.abortController = null;
      });
  },
});

export const { setQuery, setPage, setLimit, setAbortController } = searchSlice.actions;
export default searchSlice.reducer;