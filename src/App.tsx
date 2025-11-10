import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

import Search from "./pages/Search";
import Detail from "./pages/Detail";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Search />} />
          <Route path="/:id" element={<Detail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
