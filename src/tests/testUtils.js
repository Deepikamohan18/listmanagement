import React from "react";
import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../../src/features/auth/authSlice";
import usersReducer from "../../src/features/users/usersSlice";


export function renderWithProviders(
  ui,
  {
    route = "/",
    preloadedState = {},
    store = configureStore({
      reducer: { auth: authReducer, users: usersReducer },
      preloadedState,
    }),
  } = {}
) {
  return {
    store,
    ...render(
      <Provider store={store}>
        <MemoryRouter initialEntries={[route]}>
          <ConfigProvider>
            {ui}
          </ConfigProvider>
        </MemoryRouter>
      </Provider>
    ),
  };
}
