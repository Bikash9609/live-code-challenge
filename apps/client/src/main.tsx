import {StrictMode} from "react";
import ReactDOM from "react-dom/client";
import {Theme} from "@radix-ui/themes";

import {routeTree} from "./routeTree.gen";
import {createRouter, RouterProvider} from "@tanstack/react-router";

import "@radix-ui/themes/styles.css";
import "./index.css";

// Create a new router instance
const router = createRouter({routeTree});

// Register the router instance for type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <Theme>
        <RouterProvider router={router} />
      </Theme>
    </StrictMode>
  );
}
