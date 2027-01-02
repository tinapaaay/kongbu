import { Navigate, Route, Routes } from 'react-router'
import { AppLayout } from './AppLayout'
import { QuizLayout } from './QuizLayout'
import { AccountRoute } from './AccountRoute'
import { SmartReviewRoute } from './SmartReviewRoute'
import { CorrectionsRoute } from './CorrectionsRoute'
import { DrillsRoute } from './DrillsRoute'
import { ListeningRoute } from './ListeningRoute'
import { MixedListeningRoute, MixedListeningSetupRoute } from './MixedListeningRoute'
import { MistakesRoute } from './MistakesRoute'
import { MockResultsRoute, MockRoute, MockSetupRoute } from './MockRoutes'
import { MyCardsRoute, MyCardsStudyRoute } from './MyCardsRoute'
import { ProgressRoute } from './ProgressRoute'
import { SettingsRoute } from './SettingsRoute'
import { TutorRoute } from './TutorRoute'
import { WordsRoute } from './WordsRoute'
import { DashboardPage } from '../features/dashboard/DashboardPage'
import { ChapterLibraryPage } from '../features/chapters/ChapterLibraryPage'
import { ChapterPage } from '../features/chapters/ChapterPage'
import { QuizPage } from '../features/quiz/QuizPage'
import { ResultsPage } from '../features/results/ResultsPage'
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
        <Route path="practice/mistakes" element={<MistakesRoute />} />
        <Route path="practice/listening" element={<MixedListeningSetupRoute />} />
        <Route path="practice/corrections" element={<CorrectionsRoute />} />
        <Route path="practice/cards" element={<MyCardsRoute />} />
        <Route path="quiz/:sessionId/results" element={<ResultsPage />} />
        <Route path="mock" element={<MockSetupRoute />} />
        <Route path="mock/:sessionId/results" element={<MockResultsRoute />} />
        <Route path="progress" element={<ProgressRoute />} />
        <Route path="settings" element={<SettingsRoute />} />
        <Route path="account" element={<AccountRoute />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="quiz/:sessionId" element={<QuizLayout />}>
        <Route index element={<QuizPage />} />
      </Route>
      <Route path="mock/:sessionId" element={<QuizLayout />}>
        <Route index element={<MockRoute />} />
      </Route>
      <Route path="practice/review" element={<QuizLayout />}>
        <Route index element={<SmartReviewRoute />} />
      </Route>
      <Route path="practice/listening/session" element={<QuizLayout />}>
        <Route index element={<MixedListeningRoute />} />
      </Route>
      <Route path="practice/cards/study" element={<QuizLayout />}>
        <Route index element={<MyCardsStudyRoute />} />
      </Route>
      {/* Flashcards and form drills use the same distraction-free frame as a quiz. */}
      <Route path="learn/:chapterNumber/words" element={<QuizLayout />}>
        <Route index element={<WordsRoute />} />
      </Route>
      <Route path="learn/:chapterNumber/drills" element={<QuizLayout />}>
        <Route index element={<DrillsRoute />} />
      </Route>
      <Route path="learn/:chapterNumber/listening" element={<QuizLayout />}>
        <Route index element={<ListeningRoute />} />
      </Route>
    </Routes>
    </>
  )
}
