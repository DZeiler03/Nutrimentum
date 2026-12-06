import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { StoreHydration } from "@/components/store-hydration";
import { AppShell } from "@/components/layout/app-shell";
import { CatalogProvider } from "@/db/catalog-context";
import appCss from "../styles.css?url";

const APP_NAME = "Ernährungsatlas Europa";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      { name: "description", content: "Ein lokaler Naturatlas zu Nährstoffen, Lebensmitteln und dem Körper. Demo-Inhalte sind gekennzeichnet." },
      { name: "theme-color", content: "#244B38" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
  }),
  component: () => (
    <html lang="de" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <CatalogProvider>
            <StoreHydration />
            <AppShell>
              <Outlet />
            </AppShell>
          </CatalogProvider>
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
