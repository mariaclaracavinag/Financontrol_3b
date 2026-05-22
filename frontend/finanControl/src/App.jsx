import { BrowserRouter,Routes, Route } from 'react-router-dom'
import Principal from './pages/principal'
import Login from './pages/login' 

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/principal" element={<Principal />} />
      </Routes>
    </BrowserRouter>
  );
}

