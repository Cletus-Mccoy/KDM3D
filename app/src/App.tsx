import { Routes, Route } from 'react-router';
import { useLenis } from './hooks/useLenis';
import { usePageTitle } from './hooks/usePageTitle';
import MakerPage from './pages/MakerPage';
import ConsultingPage from './pages/ConsultingPage';
import PackagePage from './pages/PackagePage';
import PrivacyPage from './pages/PrivacyPage';
import NotFoundPage from './pages/NotFoundPage';
import { PACKAGE_PATH } from './site';

export default function App() {
  // Initialize smooth scroll
  useLenis();
  usePageTitle();

  return (
    <Routes>
      <Route path="/" element={<ConsultingPage />} />
      <Route path="/maker" element={<MakerPage />} />
      <Route path={PACKAGE_PATH} element={<PackagePage />} />
      <Route path="/privacy" element={<PrivacyPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
