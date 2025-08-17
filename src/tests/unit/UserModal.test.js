import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../testUtils";
import UserModal from "../../components/UserModal";

describe("UserModal", () => {
  test("renders create modal", () => {
    renderWithProviders(<UserModal open={true} onCancel={jest.fn()} onSubmit={jest.fn()} />);
    expect(screen.getByText(/create new user/i)).toBeInTheDocument();
  });

  test("submits form", () => {
    const onSubmit = jest.fn();
    renderWithProviders(<UserModal open={true} onCancel={jest.fn()} onSubmit={onSubmit} />);

    fireEvent.change(screen.getByPlaceholderText(/first name/i), { target: { value: "John" } });
    fireEvent.change(screen.getByPlaceholderText(/last name/i), { target: { value: "Doe" } });
    fireEvent.change(screen.getByPlaceholderText(/email/i), { target: { value: "john@example.com" } });
    fireEvent.change(screen.getByPlaceholderText(/profile image link/i), { target: { value: "http://avatar.png" } });

    fireEvent.click(screen.getByRole("button", { name: /submit/i }));
    expect(onSubmit).toHaveBeenCalled();
  });
});
