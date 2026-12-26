import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { CartProvider } from './store/CartContext';
import { MainLayout } from './layouts/MainLayout';

import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import FullMenuSheetPage from './pages/FullMenuSheetPage';
import DishDetailPage from './pages/DishDetailPage';
import ShelfLabPage from './pages/ShelfLabPage';
import OrderPage from './pages/OrderPage';
import TrackPage from './pages/TrackPage';
import AmbiencePage from './pages/AmbiencePage';
import ReservationsPage from './pages/ReservationsPage';
import LocationsPage from './pages/LocationsPage';
import StoryPage from './pages/StoryPage';
import CateringPage from './pages/CateringPage';
import GalleryPage from './pages/GalleryPage';
import DealsPage from './pages/DealsPage';
import ContactPage from './pages/ContactPage';
import LearningGuidePage from './pages/LearningGuidePage';

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/full-menu" element={<FullMenuSheetPage />} />
            <Route path="/menu/:slug" element={<DishDetailPage />} />
            <Route path="/shelf-lab" element={<ShelfLabPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/track" element={<TrackPage />} />
            <Route path="/ambience" element={<AmbiencePage />} />
            <Route path="/reservations" element={<ReservationsPage />} />
            <Route path="/locations" element={<LocationsPage />} />
            <Route path="/story" element={<StoryPage />} />
            <Route path="/catering" element={<CateringPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/deals" element={<DealsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/how-it-works" element={<LearningGuidePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </CartProvider>
    </BrowserRouter>
  );
}
