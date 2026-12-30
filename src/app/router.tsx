import { CheckoutPreview } from '../pages/storefront/CheckoutPreview';
import { SamplePage } from '../pages/storefront/SamplePage';
import { Route, Routes } from 'react-router';
import App from '../App';
import { pages } from '../constants/navigation';
import { NotFoundPage } from '../pages/errors/NotFoundPage';
import { PreviewPage } from '../pages/storefront/PreviewPage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<App />}>
        <Route index element={<SamplePage home />} />
        <Route path="/shop/:category?" element={<SamplePage />} />
        <Route path="/search" element={<SamplePage />} />
        <Route path="/checkout" element={<CheckoutPreview />} />
        <Route path="/product/:slug" element={<SamplePage />} />
        {Object.values(pages)
          .filter((page) => page !== pages.home && page !== pages.shop)
          .map((page) => (
            <Route key={page.path} path={page.path} element={<PreviewPage page={page} />} />
          ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
