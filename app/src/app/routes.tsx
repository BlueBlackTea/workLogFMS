import { createBrowserRouter } from "react-router";
import { ActivityLogPage } from "./components/log/ActivityLogPage";
import { CampaignPage } from "./components/campaign/CampaignPage";

export const router = createBrowserRouter([
  { path: "/",         Component: ActivityLogPage },
  { path: "/campaign", Component: CampaignPage },
], { basename: import.meta.env.BASE_URL });
