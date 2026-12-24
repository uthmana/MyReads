import React from "react";
import ReactDOM from "react-dom";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

beforeEach(() => {
  vi.stubGlobal(
    "fetch",
    vi.fn(() => Promise.resolve({ json: () => Promise.resolve({ books: [] }) }))
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it("renders the bookshelves without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
    div
  );
  expect(div.textContent).toContain("Currently Reading");
  ReactDOM.unmountComponentAtNode(div);
});
