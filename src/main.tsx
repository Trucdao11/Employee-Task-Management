import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import App from "./App";
import Login from "./components/login/login";
import Dashboard from "./components/dashboard/dashboard";
import ManageEmployee from "./components/dashboard/main-content/content/manage-employee/manage-employee";
import ManageTask from "./components/dashboard/main-content/content/manage-task/manage-task";
import PrivateRoute from "./services/private.route";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "login", element: <Login /> },
      { 
        element: <PrivateRoute/>,
        children: [
          {
        path: "dashboard",
        element: <Dashboard />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: "manage-employee", element: <ManageEmployee /> },
          { path: "manage-task", element: <ManageTask /> }
        ],
      },
        ]
      }
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
