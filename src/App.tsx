import "./styles/main.scss";
import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Builder from "./pages/Builder/Builder";

const App = () => {
  return (
    <div className="main-container">
      <Navbar />
      <Routes>
        <Route path="/" element={<Builder />} />
      </Routes>
    </div>
  );
};

export default App;
