import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import AttendeeLandingPage from "./pages/attendee-landing-page";
import { AuthProvider } from "react-oidc-context";
import { createBrowserRouter, RouterProvider } from "react-router";
import OrganizersLandingPage from "./pages/organizers-landing-page";
import DashboardManageEventPage from "./pages/dashboard-manage-event-page";
import LoginPage from "./pages/login-page";
import SignupPage from "./pages/signup-page";
import ProtectedRoute from "./components/protected-route";
import CallbackPage from "./pages/callback-page";
import DashboardListEventsPage from "./pages/dashboard-list-events-page";
import PublishedEventsPage from "./pages/published-events-page";
import PurchaseTicketPage from "./pages/purchase-ticket-page";
import DashboardListTickets from "./pages/dashboard-list-tickets";
import DashboardPage from "./pages/dashboard-page";
import DashboardViewTicketPage from "./pages/dashboard-view-ticket-page";
import DashboardValidateQrPage from "./pages/dashboard-validate-qr-page";
import DashboardTicketSales from "./pages/dashboard-ticket-sales-page";
import DashboardTicketTypes from "./pages/dashboard-ticket-types-page";
import DashboardReports from "./pages/dashboard-reports-page";

const router = createBrowserRouter([
  {
    path: "/",
    Component: AttendeeLandingPage,
  },
  {
    path: "/callback",
    Component: CallbackPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    path: "/signup",
    Component: SignupPage,
  },
  {
    path: "/events/:id",
    Component: PublishedEventsPage,
  },
  {
    path: "/events/:eventId/purchase/:ticketTypeId",
    element: (
      <ProtectedRoute>
        <PurchaseTicketPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/organizers",
    Component: OrganizersLandingPage,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/events",
    element: (
      <ProtectedRoute>
        <DashboardListEventsPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/tickets",
    element: (
      <ProtectedRoute>
        <DashboardListTickets />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/tickets/:id",
    element: (
      <ProtectedRoute>
        <DashboardViewTicketPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/validate-qr",
    element: (
      <ProtectedRoute>
        <DashboardValidateQrPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/ticket-sales",
    element: (
      <ProtectedRoute>
        <DashboardTicketSales />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/ticket-types",
    element: (
      <ProtectedRoute>
        <DashboardTicketTypes />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/reports",
    element: (
      <ProtectedRoute>
        <DashboardReports />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/events/create",
    element: (
      <ProtectedRoute>
        <DashboardManageEventPage />
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/events/update/:id",
    element: (
      <ProtectedRoute>
        <DashboardManageEventPage />
      </ProtectedRoute>
    ),
  },
]);

const oidcConfig = {
  authority: "http://localhost:9090/realms/event-ticket-platform",
  client_id: "event-ticket-platform-app",
  redirect_uri: "http://localhost:5173/callback",
  automaticSilentRenew: true,
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider {...oidcConfig}>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
);
