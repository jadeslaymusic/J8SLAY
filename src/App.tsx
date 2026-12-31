import { lazy, Suspense, useEffect, useState } from 'react';
import Songs from './Songs';
import Home from './Home';

const Playlists = lazy(() => import('./Playlists'));

export default function App() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);
  function go(to: string) {
    window.history.pushState(null, '', to);
    setPath(to);
    window.scrollTo(0, 0);
  }
  if (/^\/playlists\/?$/.test(path)) {
    return <Suspense fallback={<div className="site-shell songs-shell" />}><Playlists go={go} /></Suspense>;
  }
  return /^\/songs(\/|$)/.test(path) ? <Songs path={path} go={go} /> : <Home />;
}

