import Home from "./Home";
import Deteil from "./Deteil";
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/user/:id" element={<Deteil />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
