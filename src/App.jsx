import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import PublicLayout from "./layouts/PublicLayout";
import AnalyseLayout from "./layouts/AnalyseLayout";
import { getGuestAnalysis } from "./lib/guestAnalysis";

const Landing = lazy(() => import("./pages/Landing"));
const Analyse = lazy(() => import("./pages/Analyse"));
const AnalysisResult = lazy(() => import("./pages/AnalysisResult"));

const routes = [
  {
    element: <PublicLayout />,
    children: [
      {
        path: "/",
        element: <Landing />,
      },
    ],
  },
  {
    element: <AnalyseLayout />,
    children: [
      {
        path: "/analyse",
        element: <Analyse />,
      },
    ],
  },
  {
    path: "/analyse/:id",
    loader: ({ params }) => getGuestAnalysis(params.id),
    element: <AnalysisResult />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

const router = createBrowserRouter(routes);

export default function App() {
  return (
    <Suspense
      fallback={
        <p
          role="status"
          className="grid min-h-dvh place-items-center text-sm text-muted-foreground"
        >
          Loading…
        </p>
      }
    >
      <RouterProvider router={router} />
    </Suspense>
  );
}
