
import "./App.css";
import "./styles/crystal-global.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";

import {
  FinanceProvider,
} from "./context/FinanceContext";

import { VIEW_PATHS } from "./components/layout/navigation";

function App() {
  return (
    <BrowserRouter>
      <FinanceProvider>
        <Routes>
          {Object.values(VIEW_PATHS).map((path) => (
            <Route
              key={path}
              path={path}
              element={<Dashboard />}
            />
          ))}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />
        </Routes>
      </FinanceProvider>
    </BrowserRouter>
  );
}

export default App;
