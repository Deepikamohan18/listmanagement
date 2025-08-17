import { api } from "../../api/client";

beforeEach(() => {
  global.fetch = jest.fn();
});

describe("api helper", () => {
  it("returns JSON on success", async () => {
    const mockData = { data: "ok" };
    fetch.mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => mockData,
    });

    const result = await api("/test", { method: "GET" });
    expect(result).toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith(
      expect.stringContaining("/test"),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({ "x-api-key": "reqres-free-v1" }),
      })
    );
  });

  it("throws error when response has error json", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 400,
      statusText: "Bad Request",
      json: async () => ({ error: "Invalid credentials" }),
    });

    await expect(api("/login", { method: "POST", body: {} })).rejects.toThrow(
      "Invalid credentials"
    );
  });

  it("throws error with status text if no error json", async () => {
    fetch.mockResolvedValueOnce({
      ok: false,
      status: 500,
      statusText: "Server Error",
      json: async () => {
        throw new Error("no json");
      },
    });

    await expect(api("/fail")).rejects.toThrow("500 Server Error");
  });

  it("returns null on 204 no content", async () => {
    fetch.mockResolvedValueOnce({
      ok: true,
      status: 204,
      json: async () => ({}),
    });

    const result = await api("/delete", { method: "DELETE" });
    expect(result).toBeNull();
  });
});
