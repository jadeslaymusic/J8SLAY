import { useEffect, useState } from 'react';
import Songs from './Songs';
import Home from './Home';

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
  return /^\/songs(\/|$)/.test(path) ? <Songs path={path} go={go} /> : <Home go={go} />;
}

