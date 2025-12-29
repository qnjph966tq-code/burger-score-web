import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from '@/components/Header/Header';
import { RestaurantsPage } from '@/pages/RestaurantsPage/RestaurantsPage';
import { ReviewsPage } from '@/pages/ReviewsPage/ReviewsPage';
import { SubmitReviewPage } from '@/pages/SubmitReviewPage/SubmitReviewPage';
import { RestaurantDetailsPage } from '@/pages/RestaurantDetailsPage/RestaurantDetailsPage';
import './App.css';

function App() {
  return (
    <BrowserRouter
      future={{
        // avoids future flag warnings
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<RestaurantsPage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/submit-review" element={<SubmitReviewPage />} />
          <Route path="/restaurants/:id" element={<RestaurantDetailsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
