import { useEffect, useState } from 'react';
import playlists from '../public/playlists.json';

export default function Playlists({ go }: { go: (to: string) => void }) {
  const [query, setQuery] = useState('');
  const wanted = query.trim().toLowerCase();
  const shown = playlists.filter(list => list.name.toLowerCase().includes(wanted));

  useEffect(() => {
    const before = document.title;
    document.title = 'Playlists — J8SLAY';
    return () => { document.title = before; };
  }, []);

  const home = {
    href: '/',
    onClick: (event: React.MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      go('/');
    },
  };

  return (
    <div className="site-shell songs-shell">
      <a className="skip-link" href="#playlists">Skip to playlists</a>
      <header className="songs-nav">
        <a className="wordmark" {...home}>J8SLAY<span> ✳</span></a>
        <a {...home}>Back to the universe</a>
      </header>
      <main id="playlists" className="songs-page">
        <h1>Playlists in orbit.</h1>
        <p className="songs-lede" role="status">
          {wanted ? `${shown.length} of ${playlists.length} playlists` : `${playlists.length} playlists. Pick one to open it on Spotify.`}
        </p>
        <input className="playlist-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search playlists" aria-label="Search playlists by name" />
        {shown.length ? (
          <ul className="playlist-grid">
            {shown.map(list => (
              <li key={list.url}>
                <a href={list.url} target="_blank" rel="noreferrer">
                  <span className="playlist-cover">{list.image ? <img src={list.image} loading="lazy" alt="" /> : 'No cover'}</span>
                  <strong>{list.name}</strong>
                </a>
              </li>
            ))}
          </ul>
        ) : <p className="songs-lede">No playlist has that name.</p>}
        <p className="playlist-credit">Playlists and cover art from <a href="https://open.spotify.com" target="_blank" rel="noreferrer">Spotify</a></p>
      </main>
    </div>
  );
}
