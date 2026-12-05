/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { CvModalProvider } from './components/CvPreviewModal';
import { MainLayout } from './components/MainLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { AcademicJourney } from './pages/AcademicJourney';
import { Leadership } from './pages/Leadership';
import { Research } from './pages/Research';
import { Publications } from './pages/Publications';
import { Achievements } from './pages/Achievements';
import { Gallery } from './pages/Gallery';
import { Contact } from './pages/Contact';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CvModalProvider>
        <BrowserRouter>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/academic-journey" element={<AcademicJourney />} />
              <Route path="/leadership" element={<Leadership />} />
              <Route path="/research" element={<Research />} />
              <Route path="/publications" element={<Publications />} />
              <Route path="/achievements" element={<Achievements />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </MainLayout>
        </BrowserRouter>
      </CvModalProvider>
    </MotionConfig>
  );
}
