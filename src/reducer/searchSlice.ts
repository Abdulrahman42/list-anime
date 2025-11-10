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
};

let controller: AbortController | null = null;

const initialState: SearchState = {
  query: "",
  page: 1,
  listAnime: [],
  totalPages: 1,
  limit: 10,
  loading: false,
  error: null,
};

export const fetchListAnime = createAsyncThunk<
  { data: AnimeType[]; totalPages: number },
  { query: string; page: number; limit: number }
>("search/fetchListAnime", async ({ query, page, limit }, { rejectWithValue }) => {

  if (controller) {
    controller.abort();
  }

  controller = new AbortController();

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
    if (axios.isCancel(err) || err.name === "CanceledError") {
      return rejectWithValue("Request aborted");
    }
    return rejectWithValue(err.message);
  }
});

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
      })
      .addCase(fetchListAnime.rejected, (state, action) => {
        if (action.payload !== "Request aborted") {
          state.loading = false;
          state.error = action.payload as string;
        }
      });
  },
});

export const { setQuery, setPage, setLimit } = searchSlice.actions;
export default searchSlice.reducer;