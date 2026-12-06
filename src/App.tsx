import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { AndersonHomePage } from '@/pages/anderson/AndersonHomePage';
import { TopicDetailPage } from '@/pages/anderson/TopicDetailPage';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<AndersonHomePage />} />
        <Route path="/topics/:slug" element={<TopicDetailPage />} />
        <Route path="*" element={<AndersonHomePage />} />
      </Routes>
    </>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
