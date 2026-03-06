import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ChatProvider } from "@/contexts/ChatContext";
import { lazy, Suspense } from "react";
import NotFound from "./pages/NotFound";
import UserLayout from "./components/UserLayout";
import AstrologerLayout from "./components/AstrologerLayout";

const Login = lazy(() => import("./pages/Login"));
const AstrologerDashboard = lazy(() => import("./pages/AstrologerDashboard"));
const AstrologerLiveStream = lazy(() => import("./pages/AstrologerLiveStream"));
const AstrologerCoursesPage = lazy(() => import("./pages/AstrologerCoursesPage"));
const AstrologerCourseFormPage = lazy(() => import("./pages/AstrologerCourseFormPage"));
const AstrologerCoursePreview = lazy(() => import("./pages/AstrologerCoursePreview"));
const AstrologerProfile = lazy(() => import("./pages/AstrologerProfile"));
const AstrologerList = lazy(() => import("./pages/AstrologerList"));
const AstrologerCallHistory = lazy(() => import("./pages/AstrologerCallHistory"));
const AstrologerEarnings = lazy(() => import("./pages/AstrologerEarnings"));
const AstrologerBlogsPage = lazy(() => import("./pages/AstrologerBlogsPage"));
const AstrologerBlogFormPage = lazy(() => import("./pages/AstrologerBlogFormPage"));
const AstrologerChangePassword = lazy(() => import("./pages/AstrologerChangePassword"));
const PackageManagement = lazy(() => import("./pages/PackageManagement"));
const AstrologerRemediesPage = lazy(() => import("./pages/AstrologerRemediesPage"));

// New Astrologer Pages
const AstrologerProfilePage = lazy(() => import("./pages/AstrologerProfilePage"));
const AstrologerAvailabilityPage = lazy(() => import("./pages/AstrologerAvailabilityPage"));
const AstrologerPricingPage = lazy(() => import("./pages/AstrologerPricingPage"));
const AstrologerBookingsPage = lazy(() => import("./pages/AstrologerBookingsPage"));
const AstrologerWalletPage = lazy(() => import("./pages/AstrologerWalletPage"));
const AstrologerWithdrawalsPage = lazy(() => import("./pages/AstrologerWithdrawalsPage"));
const AstrologerReviewsPage = lazy(() => import("./pages/AstrologerReviewsPage"));
const AstrologerNotificationsPage = lazy(() => import("./pages/AstrologerNotificationsPage"));
const AstrologerSettingsPage = lazy(() => import("./pages/AstrologerSettingsPage"));
const AstrologerLiveSessionsPage = lazy(() => import("./pages/AstrologerLiveSessionsPage"));
const UserDashboard = lazy(() => import("./pages/UserDashboard"));
const UserLiveViewing = lazy(() => import("./pages/UserLiveViewing"));
const CallRinging = lazy(() => import("./pages/CallRinging"));
const InCallUI = lazy(() => import("./pages/InCallUI"));
const UserCallHistory = lazy(() => import("./pages/UserCallHistory"));
const CallDetails = lazy(() => import("./pages/CallDetails"));
const ChatPage = lazy(() => import("./pages/ChatPage"));
const UserCoursesPage = lazy(() => import("./pages/UserCoursesPage"));
const UserCourseDetail = lazy(() => import("./pages/UserCourseDetail"));
const UserMyCoursesPage = lazy(() => import("./pages/UserMyCoursesPage"));
const AstrologerLiveCourse = lazy(() => import("./pages/AstrologerLiveCourse"));
const UserLiveCourse = lazy(() => import("./pages/UserLiveCourse"));
const UserRecordedCourse = lazy(() => import("./pages/UserRecordedCourse"));
const UserBlogsPage = lazy(() => import("./pages/UserBlogsPage"));
const UserBlogDetailsPage = lazy(() => import("./pages/UserBlogDetailsPage"));
const UserChangePassword = lazy(() => import("./pages/UserChangePassword"));

// Remedy Pages
const RemediesPage = lazy(() => import("./pages/RemediesPage"));
const RemedyDetailsPage = lazy(() => import("./pages/RemedyDetailsPage"));
const RemedyBookingPage = lazy(() => import("./pages/RemedyBookingPage"));
const UserBookingsPage = lazy(() => import("./pages/UserBookingsPage"));
const BookingResponsePage = lazy(() => import("./pages/BookingResponsePage"));

// Books Pages (User)
const UserBooksPage = lazy(() => import("./pages/UserBooksPage"));
const UserBookDetailsPage = lazy(() => import("./pages/UserBookDetailsPage"));
const UserMyBooksPage = lazy(() => import("./pages/UserMyBooksPage"));
const UserBookReaderPage = lazy(() => import("./pages/UserBookReaderPage"));

// Books Pages (Astrologer)
const AstrologerBooksPage = lazy(() => import("./pages/AstrologerBooksPage"));
const AstrologerBookFormPage = lazy(() => import("./pages/AstrologerBookFormPage"));

// Public / Auth Pages
const HomePage = lazy(() => import("./pages/HomePage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const OTPVerificationPage = lazy(() => import("./pages/OTPVerificationPage"));
const ForgotPasswordPage = lazy(() => import("./pages/ForgotPasswordPage"));

// New User Pages
const UserHomePage = lazy(() => import("./pages/UserHomePage"));
const UserProfilePage = lazy(() => import("./pages/UserProfilePage"));
const UserWalletPage = lazy(() => import("./pages/UserWalletPage"));
const ShopPage = lazy(() => import("./pages/ShopPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const DailyHoroscopePage = lazy(() => import("./pages/DailyHoroscopePage"));
const KundaliPage = lazy(() => import("./pages/KundaliPage"));
const AiAstrologersListPage = lazy(() => import("./pages/AiAstrologersListPage"));
const AiAstrologerPage = lazy(() => import("./pages/AiAstrologerPage"));
const NotificationsPage = lazy(() => import("./pages/NotificationsPage"));
const UserSettingsPage = lazy(() => import("./pages/UserSettingsPage"));
const OrderHistoryPage = lazy(() => import("./pages/OrderHistoryPage"));

// Seller Pages
import SellerLayout from "./components/SellerLayout";

// Admin Pages
import AdminLayout from "./components/AdminLayout";
const SellerLoginPage = lazy(() => import("./pages/SellerLoginPage"));
const SellerRegisterPage = lazy(() => import("./pages/SellerRegisterPage"));
const SellerDashboardPage = lazy(() => import("./pages/SellerDashboardPage"));
const SellerProfilePage = lazy(() => import("./pages/SellerProfilePage"));
const SellerKYCPage = lazy(() => import("./pages/SellerKYCPage"));
const SellerProductsPage = lazy(() => import("./pages/SellerProductsPage"));
const SellerAddProductPage = lazy(() => import("./pages/SellerAddProductPage"));
const SellerOrdersPage = lazy(() => import("./pages/SellerOrdersPage"));
const SellerCategoriesPage = lazy(() => import("./pages/SellerCategoriesPage"));
const SellerShipmentsPage = lazy(() => import("./pages/SellerShipmentsPage"));
const SellerAnalyticsPage = lazy(() => import("./pages/SellerAnalyticsPage"));
const SellerNotificationsPage = lazy(() => import("./pages/SellerNotificationsPage"));
const SellerSettingsPage = lazy(() => import("./pages/SellerSettingsPage"));

// Admin Pages
const AdminLoginPage = lazy(() => import("./pages/AdminLoginPage"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage"));
const AdminAnalyticsPage = lazy(() => import("./pages/AdminAnalyticsPage"));
const AdminUsersPage = lazy(() => import("./pages/AdminUsersPage"));
const AdminAstrologersPage = lazy(() => import("./pages/AdminAstrologersPage"));
const AdminSellersPage = lazy(() => import("./pages/AdminSellersPage"));
const AdminInterviewsPage = lazy(() => import("./pages/AdminInterviewsPage"));
const AdminCoursesPage = lazy(() => import("./pages/AdminCoursesPage"));
const AdminAdminCoursesPage = lazy(() => import("./pages/AdminAdminCoursesPage"));
const AdminBlogsPage = lazy(() => import("./pages/AdminBlogsPage"));
const AdminNoticesPage = lazy(() => import("./pages/AdminNoticesPage"));
const AdminReviewsPage = lazy(() => import("./pages/AdminReviewsPage"));
const AdminCallsPage = lazy(() => import("./pages/AdminCallsPage"));
const AdminLiveSessionsPage = lazy(() => import("./pages/AdminLiveSessionsPage"));
const AdminProductsPage = lazy(() => import("./pages/AdminProductsPage"));
const AdminOrdersPage = lazy(() => import("./pages/AdminOrdersPage"));
const AdminWithdrawalsPage = lazy(() => import("./pages/AdminWithdrawalsPage"));
const AdminReportsPage = lazy(() => import("./pages/AdminReportsPage"));
const AdminModerationPage = lazy(() => import("./pages/AdminModerationPage"));
const AdminAlertsPage = lazy(() => import("./pages/AdminAlertsPage"));
const AdminSettingsPage = lazy(() => import("./pages/AdminSettingsPage"));

const queryClient = new QueryClient();

function LoadingFallback() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function ProtectedRoute({ children }: { children: React.ReactNode; requiredRole?: string }) {
  return <>{children}</>;
}

function AppRoutes() {
  const { isAuthenticated, role } = useAuth();

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/home" element={<HomePage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/verify-otp" element={<OTPVerificationPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<HomePage />} />
      <Route path="/astrologer" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerDashboard /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/dashboard" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerDashboard /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/profile" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerProfilePage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/availability" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerAvailabilityPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/courses" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerCoursesPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/courses/new" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerCourseFormPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/courses/:courseId/edit" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerCourseFormPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/course-preview/:courseId" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerCoursePreview /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/live-sessions" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerLiveSessionsPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/live/:sessionId" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLiveStream /></ProtectedRoute>} />
      <Route path="/astrologer/live-course/:courseId" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLiveCourse /></ProtectedRoute>} />
      <Route path="/astrologer/call/:callId" element={<ProtectedRoute requiredRole="astrologer"><InCallUI /></ProtectedRoute>} />
      <Route path="/astrologer/calls/history" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerCallHistory /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/calls/:callId/details" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><CallDetails /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/earnings" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerEarnings /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/pricing" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerPricingPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/packages" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><PackageManagement /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/blogs" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerBlogsPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/blogs/new" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerBlogFormPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/blogs/:blogId/edit" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerBlogFormPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/change-password" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerChangePassword /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/remedies" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerRemediesPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/bookings" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerBookingsPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/wallet" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerWalletPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/withdrawals" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerWithdrawalsPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/reviews" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerReviewsPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/notifications" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerNotificationsPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/settings" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerSettingsPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/user" element={<ProtectedRoute requiredRole="user"><UserLayout><UserHomePage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/home" element={<ProtectedRoute requiredRole="user"><UserLayout><UserHomePage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/dashboard" element={<ProtectedRoute requiredRole="user"><UserLayout><UserDashboard /></UserLayout></ProtectedRoute>} />
      <Route path="/user/astrologers" element={<ProtectedRoute requiredRole="user"><UserLayout><AstrologerList /></UserLayout></ProtectedRoute>} />
      <Route path="/user/courses" element={<ProtectedRoute requiredRole="user"><UserLayout><UserCoursesPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/courses/:type/:courseId" element={<ProtectedRoute requiredRole="user"><UserLayout><UserCourseDetail /></UserLayout></ProtectedRoute>} />
      <Route path="/user/live-course/:courseId" element={<ProtectedRoute requiredRole="user"><UserLiveCourse /></ProtectedRoute>} />
      <Route path="/user/recorded-course/:courseId" element={<ProtectedRoute requiredRole="user"><UserLayout><UserRecordedCourse /></UserLayout></ProtectedRoute>} />
      <Route path="/user/blogs" element={<ProtectedRoute requiredRole="user"><UserLayout><UserBlogsPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/blogs/:blogId" element={<ProtectedRoute requiredRole="user"><UserLayout><UserBlogDetailsPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/change-password" element={<ProtectedRoute requiredRole="user"><UserLayout><UserChangePassword /></UserLayout></ProtectedRoute>} />
      <Route path="/user/my-courses" element={<ProtectedRoute requiredRole="user"><UserLayout><UserMyCoursesPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/calls/history" element={<ProtectedRoute requiredRole="user"><UserLayout><UserCallHistory /></UserLayout></ProtectedRoute>} />
      <Route path="/user/calls/:callId/details" element={<ProtectedRoute requiredRole="user"><UserLayout><CallDetails /></UserLayout></ProtectedRoute>} />
      <Route path="/user/live/:sessionId" element={<ProtectedRoute requiredRole="user"><UserLiveViewing /></ProtectedRoute>} />
      <Route path="/user/astrologer/:astrologerId" element={<ProtectedRoute requiredRole="user"><UserLayout><AstrologerProfile /></UserLayout></ProtectedRoute>} />
      <Route path="/learn" element={<ProtectedRoute requiredRole="user"><UserLayout><UserCoursesPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/call/:callId/ringing" element={<ProtectedRoute requiredRole="user"><CallRinging /></ProtectedRoute>} />
      <Route path="/user/call/:callId" element={<ProtectedRoute requiredRole="user"><InCallUI /></ProtectedRoute>} />

      {/* New User Pages */}
      <Route path="/user/profile" element={<ProtectedRoute requiredRole="user"><UserLayout><UserProfilePage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/wallet" element={<ProtectedRoute requiredRole="user"><UserLayout><UserWalletPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/shop" element={<ProtectedRoute requiredRole="user"><UserLayout><ShopPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/shop/:productId" element={<ProtectedRoute requiredRole="user"><UserLayout><ProductDetailPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/cart" element={<ProtectedRoute requiredRole="user"><UserLayout><CartPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/orders" element={<ProtectedRoute requiredRole="user"><UserLayout><OrderHistoryPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/horoscope" element={<ProtectedRoute requiredRole="user"><UserLayout><DailyHoroscopePage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/kundali" element={<ProtectedRoute requiredRole="user"><UserLayout><KundaliPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/ai-astrologer" element={<ProtectedRoute requiredRole="user"><UserLayout><AiAstrologersListPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/ai-astrologer/chat" element={<ProtectedRoute requiredRole="user"><UserLayout><AiAstrologerPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/notifications" element={<ProtectedRoute requiredRole="user"><UserLayout><NotificationsPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/settings" element={<ProtectedRoute requiredRole="user"><UserLayout><UserSettingsPage /></UserLayout></ProtectedRoute>} />

      {/* Remedy Routes */}
      <Route path="/user/remedies" element={<ProtectedRoute requiredRole="user"><UserLayout><RemediesPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/remedies/:remedyId" element={<ProtectedRoute requiredRole="user"><UserLayout><RemedyDetailsPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/remedies/:remedyId/book/:astrologerServiceId" element={<ProtectedRoute requiredRole="user"><UserLayout><RemedyBookingPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/bookings" element={<ProtectedRoute requiredRole="user"><UserLayout><UserBookingsPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/bookings/:bookingId" element={<ProtectedRoute requiredRole="user"><UserLayout><BookingResponsePage /></UserLayout></ProtectedRoute>} />

      {/* Books Routes - User */}
      <Route path="/user/books" element={<ProtectedRoute requiredRole="user"><UserLayout><UserBooksPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/books/:bookId" element={<ProtectedRoute requiredRole="user"><UserLayout><UserBookDetailsPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/books/:bookId/read" element={<ProtectedRoute requiredRole="user"><UserBookReaderPage /></ProtectedRoute>} />
      <Route path="/user/my-books" element={<ProtectedRoute requiredRole="user"><UserLayout><UserMyBooksPage /></UserLayout></ProtectedRoute>} />

      {/* Books Routes - Astrologer */}
      <Route path="/astrologer/books" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerBooksPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/books/new" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerBookFormPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/books/:bookId/edit" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><AstrologerBookFormPage /></AstrologerLayout></ProtectedRoute>} />

      {/* Chat Routes */}
      <Route path="/astrologer/chat" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><ChatPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/astrologer/chat/:participantId" element={<ProtectedRoute requiredRole="astrologer"><AstrologerLayout><ChatPage /></AstrologerLayout></ProtectedRoute>} />
      <Route path="/user/chat" element={<ProtectedRoute requiredRole="user"><UserLayout><ChatPage /></UserLayout></ProtectedRoute>} />
      <Route path="/user/chat/:participantId" element={<ProtectedRoute requiredRole="user"><UserLayout><ChatPage /></UserLayout></ProtectedRoute>} />

      {/* Seller Routes — Public Auth */}
      <Route path="/seller/login" element={<SellerLoginPage />} />
      <Route path="/seller/register" element={<SellerRegisterPage />} />

      {/* Seller Routes — Protected Panel */}
      <Route path="/seller" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerDashboardPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/dashboard" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerDashboardPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/profile" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerProfilePage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/kyc" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerKYCPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/products" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerProductsPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/products/new" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerAddProductPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/products/:productId" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerProductsPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/products/:productId/edit" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerAddProductPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/orders" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerOrdersPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/categories" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerCategoriesPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/shipments" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerShipmentsPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/analytics" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerAnalyticsPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/notifications" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerNotificationsPage /></SellerLayout></ProtectedRoute>} />
      <Route path="/seller/settings" element={<ProtectedRoute requiredRole="seller"><SellerLayout><SellerSettingsPage /></SellerLayout></ProtectedRoute>} />

      {/* Admin Routes — Public Auth */}
      <Route path="/admin/login" element={<AdminLoginPage />} />

      {/* Admin Routes — Protected Panel */}
      <Route path="/admin" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminDashboardPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/dashboard" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminDashboardPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/analytics" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminAnalyticsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/users" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminUsersPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/astrologers" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminAstrologersPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/sellers" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminSellersPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/interviews" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminInterviewsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/courses" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminCoursesPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/admin-courses" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminAdminCoursesPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/blogs" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminBlogsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/notices" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminNoticesPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/reviews" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminReviewsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/calls" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminCallsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/live-sessions" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminLiveSessionsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/products" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminProductsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/orders" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminOrdersPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/withdrawals" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminWithdrawalsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminReportsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/moderation" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminModerationPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/alerts" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminAlertsPage /></AdminLayout></ProtectedRoute>} />
      <Route path="/admin/settings" element={<ProtectedRoute requiredRole="admin"><AdminLayout><AdminSettingsPage /></AdminLayout></ProtectedRoute>} />

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <ChatProvider>
            <Suspense fallback={<LoadingFallback />}>
              <AppRoutes />
            </Suspense>
          </ChatProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
