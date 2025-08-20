import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import GlobalStyles from './styles/GlobalStyles';
import styled from 'styled-components';

const MainContent =styled.main`
  flex-grow: 1;
  padding: 20px;
  `;

function App() {
  return (
    <Router>
      <GlobalStyles />
      <Header />
      <MainContent>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/:type/:encondedUrl" element={<DetailPage />} />
        </Routes>
      </MainContent>
    </Router>
  );
}

export default App;
