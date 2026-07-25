import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import PosterMarquee from '../components/PosterMarquee';
import FeatureGrid from '../components/FeatureGrid';
import FeaturedShowcase from '../components/FeaturedShowcase';
import FinalCTA from '../components/FinalCTA';
import Footer from '../components/Footer';
import MovieModal from '../components/MovieModal';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { type MovieData, posters } from '../data/posters';

export default function LandingPage() {
  const [selectedMovie, setSelectedMovie] = useState<MovieData | null>(null);

  useEffect(() => {
    document.title = 'Lumina — Movie Discovery Application';
  }, []);

  const handleOpenMovie = (movie: MovieData) => {
    setSelectedMovie(movie);
  };

  const handleCloseMovie = () => {
    setSelectedMovie(null);
  };

  return (
    <div className="grain-overlay ambient-glow bg-[#07070a] min-h-screen text-[#f8f8fc] relative">
      <ScrollProgressBar />
      <Navbar onSearchClick={() => handleOpenMovie(posters[0])} />

      <main className="relative z-10 space-y-0">
        <Hero onSelectMovie={handleOpenMovie} />
        <PosterMarquee onSelectMovie={handleOpenMovie} />
        <FeatureGrid />
        <FeaturedShowcase onSelectMovie={handleOpenMovie} />
        <FinalCTA onSelectMovie={handleOpenMovie} />
      </main>

      <Footer />

      {/* Interactive Movie Details Modal */}
      <MovieModal movie={selectedMovie} onClose={handleCloseMovie} />
    </div>
  );
}
