import { SiteFooter } from "./site-footer"
import { SiteHeader } from "./site-header"

/** Header, main and footer, as on the home page. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {/* Clips sideways entrance animations so they never add a horizontal scrollbar. */}
      <main className="flex-1 overflow-x-clip">{children}</main>
      <SiteFooter />
    </>
  )
}
