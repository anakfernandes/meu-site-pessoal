import { Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home/Home';
import Ajurcc from './pages/Ajurcc/Ajurcc';
import Wie from './pages/Wie/Wie';

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ajurcc" element={<Ajurcc />} />
        <Route path="/wie" element={<Wie />} />
      </Routes>
    </>
  );
}
