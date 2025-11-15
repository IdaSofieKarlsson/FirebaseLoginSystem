import { BrowserRouter, Routes, Route } from "react-router-dom";

import DemoPage from "./pages/DemoPage";

import Footer from "./components/Footer";

//implements { BrowserRouter }

function App() {
  return (
      <BrowserRouter>   
        <Routes>       
          <Route path="/" element={<DemoPage />} />
        </Routes>
        <Footer />
      </BrowserRouter>
  );
}

export default App;
