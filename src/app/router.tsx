import { BranchesPage } from '../pages/admin/BranchesPage';
import { CataloguePage } from '../pages/admin/CataloguePage';
import { StaffPage } from '../pages/admin/StaffPage';
import { RetailProvider } from '../features/retail/RetailProvider';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { OverviewPage } from '../pages/seller/OverviewPage';
import { ProductsPage } from '../pages/seller/ProductsPage';
import { InventoryPage } from '../pages/seller/InventoryPage';
import { RetailOrdersPage } from '../pages/seller/RetailOrdersPage';
import { SalesPage } from '../pages/seller/SalesPage';
import { BranchProvider } from '../features/branches/BranchProvider';
import { StoresPage } from '../pages/storefront/StoresPage';
import { ContactPage } from '../pages/storefront/ContactPage';
import { Route, Routes } from 'react-router';
import { AccountLayout } from '../layouts/AccountLayout';
import { OrdersPage } from '../pages/account/OrdersPage';
import { AddressesPage } from '../pages/account/AddressesPage';
import { WishlistPage } from '../pages/account/WishlistPage';
import { SettingsPage } from '../pages/account/SettingsPage';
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
    <BranchProvider>
      <RetailProvider>
        <Routes>
          <Route element={<App />}>
            <Route index element={<SamplePage home />} />
            <Route path="/admin" element={<DashboardLayout key="admin" admin />}>
              <Route index element={<OverviewPage />} />
              <Route path="branches" element={<BranchesPage />} />
              <Route path="products" element={<CataloguePage />} />
              <Route path="inventory" element={<InventoryPage />} />
              <Route path="orders/:orderId?" element={<RetailOrdersPage />} />
              <Route path="staff" element={<StaffPage />} />
              <Route path="analytics" element={<SalesPage />} />
            </Route>
            <Route path="/seller" element={<DashboardLayout key="seller" />}>
              <Route index element={<OverviewPage />} />
              <Route path="products" element={<ProductsPage />} />
              <Route path="inventory" element={<InventoryPage />} />
              <Route path="orders/:orderId?" element={<RetailOrdersPage />} />
              <Route path="sales" element={<SalesPage />} />
            </Route>
            <Route path="/shop/:category?" element={<SamplePage />} />
            <Route path="/search" element={<SamplePage />} />
            <Route path="/login" element={<AuthPage key="login" mode="login" />} />
            <Route path="/register" element={<AuthPage key="register" mode="register" />} />
            <Route path="/forgot-password" element={<AuthPage key="recover" mode="recover" />} />
            <Route path={pages.account.path} element={<AccountLayout />}>
              <Route index element={<SessionPage />} />
              <Route path="orders/:orderId?" element={<OrdersPage />} />
              <Route path="addresses" element={<AddressesPage />} />
              <Route path="wishlist" element={<WishlistPage />} />
              <Route path="settings" element={<SettingsPage />} />
            </Route>
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/order-confirmation" element={<OrderConfirmationPage />} />
            <Route path="/product/:slug" element={<SamplePage />} />
            <Route path={pages.stores.path} element={<StoresPage />} />
            <Route path={pages.contact.path} element={<ContactPage />} />
            {[pages.about, pages.brands, pages.policies].map((page) => (
              <Route key={page.path} path={page.path} element={<PreviewPage page={page} />} />
            ))}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </RetailProvider>
    </BranchProvider>
  );
}
