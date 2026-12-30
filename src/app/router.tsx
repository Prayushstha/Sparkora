import { Route, Routes } from 'react-router';
import App from '../App';
import { pages } from '../constants/navigation';
import { AuthPage } from '../pages/account/AuthPage';
import { SessionPage } from '../pages/account/SessionPage';
import { NotFoundPage } from '../pages/errors/NotFoundPage';
import { CheckoutPage } from '../pages/storefront/CheckoutPage';
import { OrderConfirmationPage } from '../pages/storefront/OrderConfirmationPage';
import { PreviewPage } from '../pages/storefront/PreviewPage';
import { SamplePage } from '../pages/storefront/SamplePage';

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<App />}>
        <Route index element={<SamplePage home />} />
        <Route path="/shop/:category?" element={<SamplePage />} />
        <Route path="/search" element={<SamplePage />} />
        <Route path="/login" element={<AuthPage key="login" mode="login" />} />
        <Route path="/register" element={<AuthPage key="register" mode="register" />} />
        <Route path="/forgot-password" element={<AuthPage key="recover" mode="recover" />} />
        <Route path={pages.account.path} element={<SessionPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
        <Route path="/product/:slug" element={<SamplePage />} />
        {Object.values(pages)
          .filter((page) => page !== pages.home && page !== pages.shop && page !== pages.account)
          .map((page) => (
            <Route key={page.path} path={page.path} element={<PreviewPage page={page} />} />
          ))}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
