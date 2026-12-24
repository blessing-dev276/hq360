import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PANEL_THEME_SCRIPT } from "@/components/admin/PanelThemeToggle";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
  useRouterState,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import appCss from "../styles.css?url";
import loadingCss from "../components/site/loading/route-loading.css?url";
import redesignCss from "../components/site/site-redesign.css?url";
import { PageLoadError, RouteProgress } from "@/components/site/loading/RouteLoading";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { CookieBanner } from "@/components/site/CookieBanner";
import { VisitTracker } from "@/components/site/VisitTracker";
import { DeferredWidgets } from "@/components/site/DeferredWidgets";
import { ExpertSignupDialog } from "@/components/site/ExpertSignupDialog";
import expertSignupCss from "../components/site/expert-signup-dialog.css?url";
import { BRAND } from "@/config/brand";
import { organizationSchema, serializeJsonLd } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${BRAND.name} | ${BRAND.descriptor}` },
      { name: "description", content: BRAND.positioning },
      { name: "author", content: BRAND.name },
      { property: "og:site_name", content: BRAND.name },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "theme-color", content: "#111416" },
    ],
    links: [
      { rel: "stylesheet", href: expertSignupCss },
      { rel: "stylesheet", href: appCss },
      { rel: "stylesheet", href: loadingCss },
      { rel: "stylesheet", href: redesignCss },
      {
        rel: "preload",
        href: "/fonts/inter-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/fonts/space-grotesk-latin.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "64x64" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
    ],
    scripts: [
      { type: "application/ld+json", children: serializeJsonLd(organizationSchema()) },
      { children: PANEL_THEME_SCRIPT },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: PageLoadError,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  // Admin, Scout, the expert dashboard, private audit links and checkout
  // all have their own dedicated shell and manage their own theming --
  // they never get the public SiteHeader/SiteFooter/CookieBanner/etc, and
  // admin-workspace.css / expert-signup.tsx apply hqd's dark palette to
  // themselves directly rather than relying on this wrapper.
  const platformHome = useRouterState({
    select: (state) => state.location.pathname === "/expert-websites",
  });
  const privateAudit = useRouterState({
    select: (state) =>
      state.location.pathname === "/expert" ||
      ["/author-audit", "/admin", "/scout", "/pay/", "/quote/", "/proposal/", "/academy"].some(
        (path) => state.location.pathname.startsWith(path),
      ),
  });

  return (
    <QueryClientProvider client={queryClient}>
      <RouteProgress />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <div className={privateAudit ? undefined : "hqd dark hqd-site"}>
        {!privateAudit && !platformHome && <SiteHeader />}
        <main id="main" key={pathname}>
          {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
          <Outlet />
        </main>
        {platformHome && (
          <>
            <CookieBanner />
            <VisitTracker />
            <ExpertSignupDialog />
          </>
        )}
        {!privateAudit && !platformHome && (
          <>
            <SiteFooter />
            <CookieBanner />
            <VisitTracker />
            <DeferredWidgets />
            <ExpertSignupDialog />
          </>
        )}
      </div>
    </QueryClientProvider>
  );
}
