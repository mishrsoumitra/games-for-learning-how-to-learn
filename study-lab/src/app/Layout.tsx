import { Suspense, useEffect } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigate } from 'react-router';
import { Loading } from '../components/Loading.tsx';
import { useDataStatus } from '../data/repo.ts';
import { applyUpdate, useUpdateReady } from './serviceWorker.ts';
import { useThemeSync } from './theme.ts';
import { ALL_LABS_URL, parentPath } from './wayOut.ts';

const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/flashcards', label: 'Flashcards' },
  { to: '/mnemonics', label: 'Mnemonics' },
  { to: '/results', label: 'Results' },
  { to: '/guide', label: 'Guide' },
  { to: '/settings', label: 'Settings' },
];

export function Layout() {
  useThemeSync();
  const status = useDataStatus();
  const updateReady = useUpdateReady();
  const location = useLocation();
  const navigate = useNavigate();

  const goBack = () => {
    const up = parentPath(location.pathname);
    if (up === null) window.location.assign(ALL_LABS_URL);
    else void navigate(up);
  };

  useEffect(() => {
    // Move keyboard focus to the page content on navigation, for screen readers.
    const main = document.getElementById('main');
    if (main && location.pathname !== '/') main.focus({ preventScroll: true });
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to the content
      </a>
      <header className="app-header">
        <div className="app-header-inner">
          <div className="way">
            <button type="button" className="way-btn" title="Go back one step" onClick={goBack}>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M9.5 3.5 5 8l4.5 4.5" />
              </svg>
              Back
            </button>
            <a
              className="way-btn"
              href={ALL_LABS_URL}
              title="Go to the page that lists all the labs"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2.5 7.5 8 2.5l5.5 5v6h-3.5v-4H6v4H2.5z" />
              </svg>
              All labs
            </a>
          </div>
          <Link className="brand" to="/">
            <img
              className="nst-logo"
              src={`${import.meta.env.BASE_URL}nst-logo.png`}
              alt="Newton School of Technology"
              width={104}
              height={26}
            />
            <span className="brand-name">Study Lab</span>
          </Link>
          <nav className="nav" aria-label="Main">
            {NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end ?? false}>
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {status === 'memory-only' && (
          <div className="notice notice-warn" role="status">
            This browser is not letting the app save anything. You can still do an activity, but
            your results will be gone when you close the tab. Try a normal window instead of a
            private one.
          </div>
        )}
        {updateReady && (
          <div className="notice row row-between" role="status">
            <span>A new version of Study Lab is ready.</span>
            <button type="button" className="btn btn-sm" onClick={applyUpdate}>
              Update now
            </button>
          </div>
        )}
        {status === 'loading' ? (
          <Loading />
        ) : (
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        )}
      </main>
      <footer className="app-footer">
        <div className="app-footer-inner">
          <span>
            Learning How to Learn · Newton School of Technology. Your results stay on this device.
            Nothing is sent anywhere.
          </span>
          <Link to="/guide">How the activities were built</Link>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  );
}
