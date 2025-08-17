import { fetchUsers, createUser, updateUser, deleteUser } from "../../features/users/usersSlice";
import authReducer, { loginSuccess, logout } from "../../features/auth/authSlice";

describe("authSlice", () => {
  it("handles login success", () => {
    const state = authReducer(undefined, loginSuccess({ first_name: "Alice" }));
    expect(state.isAuthenticated).toBe(true);
    expect(state.user.first_name).toBe("Alice");
  });

  it("handles logout", () => {
    const state = authReducer({ isAuthenticated: true, user: { first_name: "Bob" } }, logout());
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
  });
});

beforeEach(() => {
  global.fetch = jest.fn();
});

it("fetchUsers success", async () => {
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ data: [{ id: 1, first_name: "John" }], total_pages: 1 }), status: 200 });
  const action = await fetchUsers()( () => {}, () => ({ auth: {} }), {});
  expect(action.type).toBe("users/fetchAll/fulfilled");
  expect(action.payload[0].first_name).toBe("John");
});

it("createUser success", async () => {
  fetch.mockResolvedValueOnce({ ok: true, json: async () => ({ id: 99 }), status: 201 });
  const action = await createUser({ first_name: "Jane" })(() => {}, () => ({ auth: {} }), {});
  expect(action.type).toBe("users/create/fulfilled");
  expect(action.payload.first_name).toBe("Jane");
});
it("updateUser success", async () => {
  fetch.mockResolvedValueOnce({ ok: true, status: 204 });
  const action = await updateUser({ id: 1, data: { first_name: "Updated" } })(() => {}, () => ({ auth: {} }), {});
  expect(action.type).toBe("users/update/fulfilled");
  expect(action.payload.id).toBe(1);
}); //
it("deleteUser success", async () => {
  fetch.mockResolvedValueOnce({ ok: true, status: 204 });
  const action = await deleteUser(1)(() => {}, () => ({ auth: {} }), {});
  expect(action.type).toBe("users/delete/fulfilled");
  expect(action.payload).toBe(1);
}); //
it("fetchUsers failure", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: "Server Error",
      json: async () => { throw new Error("no json"); }
    });
  
    const action = await fetchUsers()( () => {}, () => ({ auth: {} }), {});
    expect(action.type).toBe("users/fetchAll/rejected");
    expect(action.payload).toBe("500 Server Error");   // ✅ match slice
  });
  
  it("createUser failure", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      statusText: "Bad Request",
      json: async () => { throw new Error("no json"); }
    });
  
    const action = await createUser({ first_name: "Jane" })(() => {}, () => ({ auth: {} }), {});
    expect(action.type).toBe("users/create/rejected");
    expect(action.payload).toBe("400 Bad Request");   // ✅ match slice
  });
  
  it("updateUser failure", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      statusText: "Bad Request",
      json: async () => { throw new Error("no json"); }
    });
  
    const action = await updateUser({ id: 1, data: { first_name: "Updated" } })(() => {}, () => ({ auth: {} }), {});
    expect(action.type).toBe("users/update/rejected");
    expect(action.payload).toBe("400 Bad Request");   // ✅ match slice
  });
  
  it("deleteUser failure", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      statusText: "Bad Request",
      json: async () => { throw new Error("no json"); }
    });
  
    const action = await deleteUser(1)(() => {}, () => ({ auth: {} }), {});
    expect(action.type).toBe("users/delete/rejected");
    expect(action.payload).toBe("400 Bad Request");   // ✅ match slice
  });
  