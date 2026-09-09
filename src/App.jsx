import { BrowserRouter, Route, Routes } from "react-router";
import "./assets/css/App.css";
import DefaultTemplate from "./Layout/DefaultTemplate";
import Homepage from "./pages/Homepage";
import FaqsPage from "./pages/FaqsPage";
import RicamiPage from "./pages/RicamiPage";
import StampaPage from "./pages/StampaPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DefaultTemplate />}>
          <Route element={<Homepage />} path="/"></Route>
          <Route element={<StampaPage />} path="/Stampa"></Route>
          <Route element={<RicamiPage />} path="/Ricami"></Route>
          <Route element={<FaqsPage />} path="/Faqs"></Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
