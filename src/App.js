import { BrowserRouter, Routes, Route } from "react-router-dom";
import NamePage from "./components/NamePage";
import TossPage from "./components/TossPage";
import MainPage from "./components/MainPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<NamePage />} />
        <Route
          path="/toss"
          element={
            <TossPage
              name1="Player1"
              name2="Player2"
            />
          }
        />
        <Route
          path="/main"
          element={
            <MainPage
              name1="Player1"
              name2="Player2"
              winner="Player1"
              choice="Batting"
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
