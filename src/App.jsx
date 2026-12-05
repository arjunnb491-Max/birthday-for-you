import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { JourneyProvider, StepGuard } from './context/JourneyContext';
import { AudioProvider } from './context/AudioContext';
import Page1Beginning from './pages/Page1Beginning';
import Page2OurWorld from './pages/Page2OurWorld';
import Page3Memories from './pages/Page3Memories';
import Page4Letter from './pages/Page4Letter';
import Page5Finale from './pages/Page5Finale';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Page1Beginning />} />
        <Route
          path="/our-world"
          element={
            <StepGuard step={2}>
              <Page2OurWorld />
            </StepGuard>
          }
        />
        <Route
          path="/memories"
          element={
            <StepGuard step={3}>
              <Page3Memories />
            </StepGuard>
          }
        />
        <Route
          path="/letter"
          element={
            <StepGuard step={4}>
              <Page4Letter />
            </StepGuard>
          }
        />
        <Route
          path="/finale"
          element={
            <StepGuard step={5}>
              <Page5Finale />
            </StepGuard>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AudioProvider>
        <JourneyProvider>
          <AnimatedRoutes />
        </JourneyProvider>
      </AudioProvider>
    </BrowserRouter>
  );
}
