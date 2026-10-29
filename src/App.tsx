import { Navigate, Route, Routes } from 'react-router-dom';
import CaseStudy from './pages/CaseStudy';
import Contact from './pages/Contact';
import Evidence from './pages/Evidence';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Story from './pages/Story';
import Work from './pages/Work';
import { ThemeProvider } from './hooks/useTheme';

export default function App() {
  return (
    <ThemeProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/story" element={<Story />} />
        <Route path="/evidence" element={<Evidence />} />
        <Route path="/contact" element={<Contact />} />
        {/* Old URLs, kept so shared links still land on the right page. */}
        <Route path="/case-study/warranty" element={<Navigate to="/evidence?project=warranty-workflow" replace />} />
        <Route path="/case-study/*" element={<Navigate to="/work" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </ThemeProvider>
  );
}
