import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../../api/client";

export const fetchUsers = createAsyncThunk(
  "users/fetchAll",
  async (_, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const first = await api("/users", { params: { page: 1, per_page: 6 }, token });
      const totalPages = first.total_pages || 1;
      let all = first.data || [];
      for (let p = 2; p <= totalPages; p++) {
        const page = await api("/users", { params: { page: p, per_page: 6 }, token });
        all = all.concat(page.data || []);
      }
      return all;
    } catch (err) {
      return rejectWithValue(err.message || "Failed to load users");
    }
  }
);

export const createUser = createAsyncThunk(
  "users/create",
  async (payload, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      const res = await api("/users", { method: "POST", body: payload, token });
      return { id: res.id || Math.random().toString(36).slice(2), ...payload };
    } catch (err) {
      return rejectWithValue(err.message || "Create failed");
    }
  }
);

export const updateUser = createAsyncThunk(
  "users/update",
  async ({ id, data }, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      await api(`/users/${id}`, { method: "PUT", body: data, token });
      return { id, ...data };
    } catch (err) {
      return rejectWithValue(err.message || "Update failed");
    }
  }
);

export const deleteUser = createAsyncThunk(
  "users/delete",
  async (id, { getState, rejectWithValue }) => {
    try {
      const token = getState().auth.token;
      await api(`/users/${id}`, { method: "DELETE", token });
      return id;
    } catch (err) {
      return rejectWithValue(err.message || "Delete failed");
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState: { items: [], status: "idle", error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchUsers.pending, (s) => {
      s.status = "loading";
    })
      .addCase(fetchUsers.fulfilled, (s, a) => {
        s.status = "succeeded";
        s.items = a.payload;
      })
      .addCase(fetchUsers.rejected, (s, a) => {
        s.status = "failed";
        s.error = a.payload;
      })
      .addCase(createUser.fulfilled, (s, a) => {
        s.items.unshift(a.payload);
      })
      .addCase(updateUser.fulfilled, (s, a) => {
        const i = s.items.findIndex((u) => u.id === a.payload.id);
        if (i !== -1) s.items[i] = { ...s.items[i], ...a.payload };
      })
      .addCase(deleteUser.fulfilled, (s, a) => {
        s.items = s.items.filter((u) => u.id !== a.payload);
      });
  },
});

export default usersSlice.reducer;