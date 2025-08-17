import { screen } from "@testing-library/react";
import App from "./App";
import { renderWithProviders } from "./tests/testUtils";

test("renders the app and navigates", () => {
  renderWithProviders(<App />, {
    preloadedState: {
      auth: { token: "abc", email: "test@example.com" },
      users: { items: [], status: "idle" },
    },
    route: "/users",
  });

  expect(screen.getByText(/users/i)).toBeInTheDocument();
});
