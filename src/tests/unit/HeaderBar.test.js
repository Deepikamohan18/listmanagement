import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../testUtils";
import HeaderBar from "../../components/HeaderBar";

describe("HeaderBar", () => {
  test("renders app title", () => {
    renderWithProviders(<HeaderBar />);
    expect(screen.getByText(/user management/i)).toBeInTheDocument();
  });

  test("shows login button when not authenticated", () => {
    renderWithProviders(<HeaderBar />);
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });

  test("shows user menu when authenticated", () => {
    const preloadedState = { auth: { isAuthenticated: true, user: { first_name: "John" } } };
    renderWithProviders(<HeaderBar />, { preloadedState });
    expect(screen.getByText(/john/i)).toBeInTheDocument();
  });

  test("logout button works", () => {
    const preloadedState = { auth: { isAuthenticated: true, user: { first_name: "John" } } };
    renderWithProviders(<HeaderBar />, { preloadedState });
    fireEvent.click(screen.getByRole("button", { name: /logout/i }));
    expect(screen.getByRole("button", { name: /login/i })).toBeInTheDocument();
  });
});
