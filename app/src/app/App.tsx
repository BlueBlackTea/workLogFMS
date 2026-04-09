import { RouterProvider } from "react-router";
import { AppContextProvider } from "./context/AppContext";
import { router } from "./routes";

export default function App() {
  return (
    <AppContextProvider>
      <RouterProvider router={router} />
    </AppContextProvider>
  );
}
