import reducer, { loginThunk, logout } from "../../features/auth/authSlice";

beforeEach(() => {
  global.fetch = jest.fn();
  localStorage.clear();
});

it("handles login success", async () => {
  fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({ token: "abc" }),
    status: 200
  });

  const action = await loginThunk({ email: "x", password: "y" })(() => {}, () => ({}), {});
  expect(action.type).toBe("auth/login/fulfilled");
  expect(action.payload.token).toBe("abc");
});

it("handles login failure", async () => {
  fetch.mockResolvedValueOnce({ ok: false, status: 400, statusText: "Bad Request", json: async () => ({ error: "Invalid" }) });

  const action = await loginThunk({ email: "bad", password: "x" })(() => {}, () => ({}), {});
  expect(action.type).toBe("auth/login/rejected");
});

it("logout clears token", () => {
  const state = { token: "t", email: "e" };
  expect(reducer(state, logout())).toEqual({ token: null, email: null });
});
