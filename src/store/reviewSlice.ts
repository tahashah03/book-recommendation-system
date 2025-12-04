import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface Review {
  bookId: string;
  rating: number;
  reviewText: string;
  timestamp: number;
}

interface ReviewState {
  reviews: Record<string, Review>;
}

const initialState: ReviewState = {
  reviews: {},
};

const reviewSlice = createSlice({
  name: "reviews",
  initialState,
  reducers: {
    addReview: (state, action: PayloadAction<Review>) => {
      state.reviews[action.payload.bookId] = action.payload;
    },
  },
});

export const { addReview } = reviewSlice.actions;
export default reviewSlice.reducer;
