import { Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import { BrowsePage } from './pages/BrowsePage';
import { MovieDetailPage } from './pages/MovieDetailPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { TopLoadingBar } from './components/TopLoadingBar';
import { LoadingScreen } from './components/LoadingScreen';

/**
 * App — Root component.
 */
function App() {
  return (
    <>
      <LoadingScreen minimumShowMs={2500} />
      <TopLoadingBar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/movie/:id" element={<MovieDetailPage />} />
        <Route path="/favorites" element={<FavoritesPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
