import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../testUtils";
import LoginPage from "../../pages/LoginPage";

test("renders and submits login form", () => {
  renderWithProviders(<LoginPage />, { route: "/login" });

  fireEvent.change(screen.getByPlaceholderText(/email/i), {
    target: { value: "test@example.com" },
  });
  fireEvent.change(screen.getByPlaceholderText(/password/i), {
    target: { value: "password123" },
  });

  fireEvent.click(screen.getByRole("button", { name: /login/i }));

  expect(screen.getByText(/loading/i)).toBeInTheDocument();
});
