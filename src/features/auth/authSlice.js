import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../api/client";

export const loginThunk = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await api("/login", { method: "POST", body: { email, password } });
      return { token: data.token, email };
    } catch (err) {
      return rejectWithValue(err.message || "Login failed");
    }
  }
);

const initial = (() => {
  const token = localStorage.getItem("token");
  const email = localStorage.getItem("email");
  return { token: token || null, email: email || null, status: "idle", error: null };
})();

const authSlice = createSlice({
  name: "auth",
  initialState: initial,
  reducers: {
    logout(state) {
      state.token = null;
      state.email = null;
      localStorage.removeItem("token");
      localStorage.removeItem("email");
    },
  },
  extraReducers: (b) => {
    b.addCase(loginThunk.pending, (s) => {
      s.status = "loading";
      s.error = null;
    })
      .addCase(loginThunk.fulfilled, (s, a) => {
        s.status = "succeeded";
        s.token = a.payload.token;
        s.email = a.payload.email;
        localStorage.setItem("token", a.payload.token);
        localStorage.setItem("email", a.payload.email);
      })
      .addCase(loginThunk.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.payload || "Login failed";
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;