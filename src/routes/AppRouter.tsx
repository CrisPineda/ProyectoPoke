import { Routes, Route, Navigate } from 'react-router-dom';
import { PokedexListPage } from '../features/pokedex/pages/PokedexListPage';
import { PokemonDetailPage } from '../features/pokedex/pages/PokemonDetailPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<PokedexListPage />} />
      <Route path="/pokemon/:name" element={<PokemonDetailPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}