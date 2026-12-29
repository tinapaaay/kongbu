import { Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './AppLayout'
import { QuizLayout } from './QuizLayout'
import { SmartReviewRoute } from './SmartReviewRoute'
import { ListeningRoute } from './ListeningRoute'
import { MyCardsRoute, MyCardsStudyRoute } from './MyCardsRoute'
import { ProgressRoute } from './ProgressRoute'
import { TutorRoute } from './TutorRoute'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { ChapterLibraryPage } from '../features/chapters/ChapterLibraryPage'
import { ChapterPage } from '../features/chapters/ChapterPage'
import { QuizPage } from '../features/quiz/QuizPage'
import { ResultsPage } from '../features/results/ResultsPage'
import { MistakesPage } from '../features/mistakes/MistakesPage'
import { CorrectionsPage } from '../features/corrections/CorrectionsPage'
import { SettingsPage } from '../features/settings/SettingsPage'
import { WordsPage } from '../features/words/WordsPage'
import { DrillsPage } from '../features/drills/DrillsPage'
import { MockSetupPage } from '../features/mock/MockSetupPage'
import { MockPage } from '../features/quiz/MockPage'
import { MockResultsPage } from '../features/results/MockResultsPage'
import { PrefetchChapters } from './PrefetchChapters'
import { NotFoundPage } from '../components/NotFoundPage'

/**
 * Every screen and its URL, in one place.
 * Screens inside <AppLayout> get the main navigation.
 * The quiz uses <QuizLayout>, which hides navigation so the learner can focus.
 */
export function AppRoutes() {
  return (
    <>
      <PrefetchChapters />
      <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="learn" element={<ChapterLibraryPage />} />
        <Route path="learn/:chapterNumber" element={<ChapterPage />} />
        <Route path="learn/:chapterNumber/tutor" element={<TutorRoute />} />
        <Route path="practice" element={<Navigate to="/practice/mistakes" replace />} />
        <Route path="practice/mistakes" element={<MistakesPage />} />
        <Route path="practice/corrections" element={<CorrectionsPage />} />
        <Route path="practice/cards" element={<MyCardsRoute />} />
        <Route path="quiz/:sessionId/results" element={<ResultsPage />} />
        <Route path="mock" element={<MockSetupPage />} />
        <Route path="mock/:sessionId/results" element={<MockResultsPage />} />
        <Route path="progress" element={<ProgressRoute />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="quiz/:sessionId" element={<QuizLayout />}>
        <Route index element={<QuizPage />} />
      </Route>
      <Route path="mock/:sessionId" element={<QuizLayout />}>
        <Route index element={<MockPage />} />
      </Route>
      <Route path="practice/review" element={<QuizLayout />}>
        <Route index element={<SmartReviewRoute />} />
      </Route>
      <Route path="practice/cards/study" element={<QuizLayout />}>
        <Route index element={<MyCardsStudyRoute />} />
      </Route>
      {/* Flashcards and form drills use the same distraction-free frame as a quiz. */}
      <Route path="learn/:chapterNumber/words" element={<QuizLayout />}>
        <Route index element={<WordsPage />} />
      </Route>
      <Route path="learn/:chapterNumber/drills" element={<QuizLayout />}>
        <Route index element={<DrillsPage />} />
      </Route>
      <Route path="learn/:chapterNumber/listening" element={<QuizLayout />}>
        <Route index element={<ListeningRoute />} />
      </Route>
    </Routes>
    </>
  )
}
