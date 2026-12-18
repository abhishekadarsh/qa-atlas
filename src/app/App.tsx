import { Navigate, Route, Routes } from "react-router-dom";
import { SiteLayout } from "../components/layout/SiteLayout";
import { HomePage } from "../features/home/HomePage";
import { SchoolsPage } from "../features/learning-paths/SchoolsPage";
import { LessonPage } from "../features/lessons/LessonPage";
import { NotFoundPage } from "../features/common/NotFoundPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Navigate to="/en" replace />} />
        <Route path="/:language" element={<HomePage />} />
        <Route path="/:language/learning-paths" element={<SchoolsPage />} />
        <Route path="/:language/:schoolSlug/:lessonSlug" element={<LessonPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}