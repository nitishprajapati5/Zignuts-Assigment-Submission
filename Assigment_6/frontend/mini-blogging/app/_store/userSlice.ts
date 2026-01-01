import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import StoreLoginData from "../_types/StoreLogin";

const initialState: StoreLoginData = {
  data: {
    id: "",
    name: "",
    email: "",
    createdAt: "",
    updatedAt: "",
    isAdmin: false,
    isDeleted: false,
    isVerified: false,
    password: "",
  },
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<StoreLoginData>) => {
      return action.payload;
    },
    clearUser: () => {
      return initialState;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export const getUser = (state: { user: StoreLoginData }) => state.user.data;
export default userSlice.reducer;
