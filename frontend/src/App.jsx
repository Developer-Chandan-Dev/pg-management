import PGRoutes from "./routes/PGRoutes";
import { Route, Routes } from 'react-router-dom';
import ClientRoutes from "./routes/ClientRoutes";

function App() {
  return (
    <div className="bg-white">
      <>
        <Routes>
          <Route path="/" element={<ClientRoutes />} />
          <Route path="/pgs/*" element={<PGRoutes />} />
        </Routes>
      </>
    </div>
  );
}

export default App;
