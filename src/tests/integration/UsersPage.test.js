import { screen } from "@testing-library/react";
import UsersPage from "../../pages/UsersPage";
import { renderWithProviders } from "../testUtils";

test("renders user table and card view", () => {
  renderWithProviders(<UsersPage />, {
    preloadedState: {
      users: {
        items: [
          { id: 1, first_name: "Alice", last_name: "Smith", email: "a@b.com", avatar: "x" },
        ],
        status: "succeeded",
      },
    },
  });

  expect(screen.getByText(/alice/i)).toBeInTheDocument();
  expect(screen.getByText(/smith/i)).toBeInTheDocument();
});
