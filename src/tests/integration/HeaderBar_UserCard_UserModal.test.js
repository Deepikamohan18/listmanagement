import React from "react";
import { render, screen } from "@testing-library/react"; 
import { ConfigProvider } from "antd";
import UserCard from "../../components/UserCard";
import UserModal from "../../components/UserModal";

describe("HeaderBar + UserCard + UserModal", () => {
  it("renders user card", () => {
    const mockUser = {
      id: 1,
      first_name: "John",
      last_name: "Doe",
      email: "j@d.com",
      avatar: "x",
    };

    render(
      <ConfigProvider>
        <UserCard user={mockUser} onEdit={jest.fn()} onDelete={jest.fn()} />
      </ConfigProvider>
    );

    expect(screen.getByText("John Doe")).toBeInTheDocument();
    expect(screen.getByText("j@d.com")).toBeInTheDocument();
  });

  it("renders user modal", () => {
    render(
      <ConfigProvider>
        <UserModal open={true} onCancel={jest.fn()} onSubmit={jest.fn()} />
      </ConfigProvider>
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
