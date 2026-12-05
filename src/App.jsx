import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';

import Home from './pages/Home';
import Scriptures from './pages/Scriptures';
import ScripturePage from './pages/ScripturePage';
import ChapterPage from './pages/ChapterPage';
import VersePage from './pages/VersePage';

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/scriptures" element={<Scriptures />} />

        <Route
          path="/scriptures/:scriptureSlug"
          element={<ScripturePage />}
        />

        <Route
          path="/scriptures/:scriptureSlug/:chapterNumber"
          element={<ChapterPage />}
        />

        <Route
          path="/scriptures/:scriptureSlug/:chapterNumber/:verseNumber"
          element={<VersePage />}
        />
      </Routes>
    </>
  );
}

export default App;