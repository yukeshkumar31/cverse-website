import { Navigate, Route, Routes } from 'react-router-dom'
import { SiteLayout } from './components/shell/SiteLayout'
import { HiPage } from './pages/HiPage'
import { CurriculumPage } from './pages/CurriculumPage'
import { CoursePage } from './pages/CoursePage'
import { SubcoursePage } from './pages/SubcoursePage'
import { ProjectsPage } from './pages/ProjectsPage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { StoriesPage } from './pages/StoriesPage'
import { StoryDetailPage } from './pages/StoryDetailPage'
import { GamesPage } from './pages/GamesPage'
import { GameDetailPage } from './pages/GameDetailPage'
import { KnockPage } from './pages/KnockPage'
import { LegalPage } from './pages/LegalPage'
import { NotFoundPage } from './pages/NotFoundPage'

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<HiPage />} />
        <Route path="/curriculum" element={<CurriculumPage />} />
        <Route path="/curriculum/:courseSlug" element={<CoursePage />} />
        <Route path="/curriculum/:courseSlug/:subSlug" element={<SubcoursePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
        <Route path="/stories" element={<StoriesPage />} />
        <Route path="/stories/:slug" element={<StoryDetailPage />} />
        <Route path="/games" element={<GamesPage />} />
        <Route path="/games/:slug" element={<GameDetailPage />} />
        <Route path="/knock" element={<KnockPage />} />
        <Route path="/privacy-policy" element={<LegalPage kind="privacy" />} />
        <Route path="/terms" element={<LegalPage kind="terms" />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}
