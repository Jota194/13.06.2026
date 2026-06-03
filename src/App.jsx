import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritosProvider } from './context/FavoritosContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Cardapio } from './pages/Cardapio';
import { Contato } from './pages/Contato';
import './App.css';

function App() {
  return (
    <Router>
      <FavoritosProvider>
        <div className="app-container">
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/cardapio" element={<Cardapio />} />
            <Route path="/contato" element={<Contato />} />
          </Routes>
          <Footer />
        </div>
      </FavoritosProvider>
    </Router>
  );
}

export default App;
