import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  BookOpen,
  GraduationCap,
  Home,
  Menu,
  MoreHorizontal,
  Users,
  X,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useClaudeAuth } from "@/ClaudeAuth";

const desktopItems = [
  { label: "Practice", to: "/" },
  { label: "Study Guide", to: "/study-guide" },
  { label: "Course", to: "/course" },
  { label: "RE1", to: "/re1" },
  { label: "Knowledge", to: "/deeper-knowledge" },
  { label: "Community", to: "/community" },
  { label: "Resources", to: "/resources" },
];

const moreItems = [
  { label: "Blog", to: "/blog" },
  { label: "CPD calculator", to: "/cpd-calculator" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

const bottomItems = [
  { label: "Home", to: "/", icon: Home },
  { label: "Study", to: "/study-guide", icon: BookOpen },
  { label: "RE1", to: "/re1", icon: GraduationCap },
  { label: "Forum", to: "/community", icon: Users },
];

function isActivePath(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function MainNav() {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const { pathname } = useLocation();
  const { profile } = useClaudeAuth();
  const track = profile?.exam_track ?? (pathname.startsWith("/re1") ? "RE1" : "RE5");

  useEffect(() => {
    setOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open || moreOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, moreOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border/80 bg-[#031427]/95 pt-[env(safe-area-inset-top)] backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2.5 text-slate-100">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 to-amber-500 text-sm font-extrabold text-[#412d00]">
              R
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-white sm:text-base">
                RE5 Certify Pro
              </span>
              <span className="hidden text-xs text-slate-400 sm:block">
                FSCA RE5 / RE1 exam prep
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {desktopItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="rounded-full px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/5 hover:text-amber-200"
                activeClassName="bg-amber-300/15 text-amber-200"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden items-center rounded-full border border-border bg-card/70 p-0.5 sm:flex">
              <Link
                to="/"
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  track === "RE5" ? "bg-amber-300 text-[#412d00]" : "text-slate-300"
                }`}
              >
                RE5
              </Link>
              <Link
                to="/re1"
                className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                  track === "RE1" ? "bg-amber-300 text-[#412d00]" : "text-slate-300"
                }`}
              >
                RE1
              </Link>
            </div>

            <button
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-slate-200 lg:hidden"
              type="button"
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              onClick={() => setOpen((current) => !current)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="border-t border-border bg-[#031427] lg:hidden">
            <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-3 sm:px-6" aria-label="Mobile">
              {[...desktopItems, ...moreItems].map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-slate-100 hover:bg-white/5"
                  activeClassName="bg-amber-300/15 text-amber-200"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <nav
        className="mobile-bottom-nav fixed inset-x-0 bottom-0 z-50 border-t border-border bg-[#031427]/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden"
        aria-label="Thumb navigation"
      >
        <div className="grid grid-cols-5">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            const active = isActivePath(pathname, item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex min-h-[4.25rem] flex-col items-center justify-center gap-1 text-[11px] font-medium ${
                  active ? "text-amber-200" : "text-slate-400"
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
          <button
            type="button"
            className={`flex min-h-[4.25rem] flex-col items-center justify-center gap-1 text-[11px] font-medium ${
              moreOpen ? "text-amber-200" : "text-slate-400"
            }`}
            aria-expanded={moreOpen}
            onClick={() => setMoreOpen((current) => !current)}
          >
            <MoreHorizontal className="h-5 w-5" />
            More
          </button>
        </div>
      </nav>

      {moreOpen ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-black/50"
            aria-label="Close more menu"
            onClick={() => setMoreOpen(false)}
          />
          <div className="absolute inset-x-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom))] rounded-t-2xl border border-border bg-card p-4 shadow-2xl">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              More
            </p>
            <div className="grid gap-1">
              {[
                { label: "RE5 course", to: "/course" },
                { label: "Deeper Knowledge", to: "/deeper-knowledge" },
                { label: "Resources", to: "/resources" },
                ...moreItems,
              ].map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-foreground hover:bg-white/5"
                  onClick={() => setMoreOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
