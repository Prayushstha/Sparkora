import { Route, Routes } from 'react-router';
import App from '../App';
import { pages } from '../constants/navigation';
import { NotFoundPage } from '../pages/errors/NotFoundPage';
import { PreviewPage } from '../pages/storefront/PreviewPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<App />}>
        {Object.values(pages).map((page) => (
          <Route key={page.path} path={page.path} element={<PreviewPage page={page} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
