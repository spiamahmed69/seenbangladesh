import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import { TravelMapPage, WorldMapPage, PhotoMapPage, PassportPage } from './pages/Maps.jsx'
import { GuidePage, DistrictPage, ExplorePage } from './pages/Guide.jsx'
import { PlanPage } from './pages/Plan.jsx'
import { TrainPage } from './pages/Train.jsx'
import { TouristMapPage, PlacePage } from './pages/Tourist.jsx'
import { FamousPage } from './pages/Famous.jsx'
import { QuizPage, GuessPage, PuzzlePage, FarthestPage, LeaderboardPage } from './pages/Quiz.jsx'
import { StorePage, BundlesPage, BangladeshMapsPage } from './pages/Store.jsx'
import { BlogPage, BlogPostPage } from './pages/Blog.jsx'
import { AboutPage, ContactPage, NotFoundPage, PrivacyPage, RefundPage, TermsPage } from './pages/Static.jsx'

// Route tree shared by the browser entry and the prerender entry.
// Single source of truth for routes lives in src/data/site.js (ROUTES).
export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<TravelMapPage />} />
        <Route path="/world" element={<WorldMapPage />} />
        <Route path="/photomap" element={<PhotoMapPage />} />
        <Route path="/passport" element={<PassportPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/guide" element={<GuidePage />} />
        <Route path="/guide/:slug" element={<DistrictPage />} />
        <Route path="/plan" element={<PlanPage />} />
        <Route path="/train" element={<TrainPage />} />
        <Route path="/tourist-map" element={<TouristMapPage />} />
        <Route path="/place/:slug" element={<PlacePage />} />
        <Route path="/famous" element={<FamousPage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/guess" element={<GuessPage />} />
        <Route path="/puzzle" element={<PuzzlePage />} />
        <Route path="/farthest" element={<FarthestPage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="/store" element={<StorePage />} />
        <Route path="/map-bundles" element={<BundlesPage />} />
        <Route path="/bangladesh-maps" element={<BangladeshMapsPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/refund" element={<RefundPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
