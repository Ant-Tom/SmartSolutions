import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import RukovodstvoPage from './pages/RukovodstvoPage'

function Layout({ children }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          <Link to="/" className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">SmartSolutions</span>
          </Link>
          <ul className="nav-links">
            <li><Link to="/">Главная</Link></li>
            <li><a href="/#features">Направления</a></li>
            <li><a href="/#about">О компании</a></li>
            <li><Link to="/rukovodstvo">Руководство</Link></li>
            <li><a href="/#contact">Контакты</a></li>
          </ul>
        </div>
      </nav>

      <main>{children}</main>

      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <Link to="/" className="logo">
                <span className="logo-icon">⚡</span>
                <span className="logo-text">SmartSolutions</span>
              </Link>
              <p>Поставщик проверенный временем. Подберём решения для вашей задачи — просто расскажите нам о ней!</p>
            </div>
            <div className="footer-section">
              <h4>Навигация</h4>
              <ul>
                <li><Link to="/">Главная</Link></li>
                <li><a href="/#features">Направления</a></li>
                <li><a href="/#about">О компании</a></li>
                <li><Link to="/rukovodstvo">Руководство</Link></li>
                <li><a href="/#contact">Контакты</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Контакты</h4>
              <ul>
                <li>📧 kzn@gk-ur.ru</li>
                <li>📱 +7 (843) 210-26-05</li>
                <li>📍 Казань, пр. Ямашева, 37А</li>
                <li>🕐 8:00 — 18:00</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 ГК «Умные решения». Все права защищены.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <Layout>
              <HomePage />
            </Layout>
          }
        />
        <Route
          path="/rukovodstvo"
          element={
            <Layout>
              <RukovodstvoPage />
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
