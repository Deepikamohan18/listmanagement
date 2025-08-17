import React from "react";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithProviders } from "../testUtils";
import UserCard from "../../components/UserCard";

describe("UserCard", () => {
  const mockUser = {
    id: 1,
    first_name: "Jane",
    last_name: "Doe",
    email: "jane@example.com",
    avatar: "http://example.com/avatar.png",
  };

  test("renders user info", () => {
    renderWithProviders(<UserCard user={mockUser} onEdit={jest.fn()} onDelete={jest.fn()} />);
    expect(screen.getByText(/jane doe/i)).toBeInTheDocument();
    expect(screen.getByText(/jane@example.com/i)).toBeInTheDocument();
  });

  test("calls onEdit when edit clicked", () => {
    const onEdit = jest.fn();
    renderWithProviders(<UserCard user={mockUser} onEdit={onEdit} onDelete={jest.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: /edit/i }));
    expect(onEdit).toHaveBeenCalled();
  });

  test("calls onDelete when delete clicked", () => {
    const onDelete = jest.fn();
    renderWithProviders(<UserCard user={mockUser} onEdit={jest.fn()} onDelete={onDelete} />);
    fireEvent.click(screen.getByRole("button", { name: /delete/i }));
    expect(onDelete).toHaveBeenCalled();
  });
});
