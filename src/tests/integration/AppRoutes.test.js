import authReducer from "../../features/auth/authSlice";
import usersReducer from "../../features/users/usersSlice";
import React from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { MemoryRouter } from "react-router-dom";
import { render, screen } from "@testing-library/react";
import AppRoutes from "../../router";

function renderWithStore(initialState, initialRoute = "/") {
  const store = configureStore({
    reducer: { auth: authReducer, users: usersReducer },
    preloadedState: initialState,
  });

  return render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[initialRoute]}>
        <AppRoutes />
      </MemoryRouter>
    </Provider>
  );
}

describe("AppRoutes", () => {
  it("redirects / to /login when not authenticated", () => {
    renderWithStore({
      auth: { token: null },
      users: { items: [], status: "idle" },
    }, "/");

    expect(screen.getByText(/login/i)).toBeInTheDocument();
  });

  it("redirects / to /users when authenticated", () => {
    renderWithStore({
      auth: { token: "abc" },
      users: { items: [], status: "idle" },
    }, "/");

    expect(screen.getByText(/users/i)).toBeInTheDocument();
  });

  it("protects /users route when not authenticated", () => {
    renderWithStore({
      auth: { token: null },
      users: { items: [], status: "idle" },
    }, "/users");

    expect(screen.getByText(/login/i)).toBeInTheDocument();
  });
});
