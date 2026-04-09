import { createBrowserRouter } from "react-router";
import { DetailedActivities } from "./pages/DetailedActivities";
import { SimpleActivities } from "./pages/SimpleActivities";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DetailedActivities,
  },
  {
    path: "/simple",
    Component: SimpleActivities,
  },
]);
