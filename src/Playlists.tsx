import { useEffect, useState } from 'react';
import playlists from '../public/playlists.json';
import folders from '../public/folders.json';

type Playlist = (typeof playlists)[number];
type Folder = { name: string; items: Entry[] };
type Entry = Folder | string;

const byId = new Map(playlists.map(list => [list.url.split('/').pop()!.split('?')[0], list]));
const tree = folders as Entry[];

const count = (folder: Folder): number =>
  folder.items.reduce<number>((total, item) => total + (typeof item === 'string' ? 1 : count(item)), 0);

function Card({ list }: { list: Playlist }) {
  return (
    <li>
      <a href={list.url} target="_blank" rel="noreferrer">
        <span className="playlist-cover">{list.image ? <img src={list.image} loading="lazy" alt="" /> : 'No cover'}</span>
        <strong>{list.name}</strong>
      </a>
    </li>
  );
}

export default function Playlists({ go }: { go: (to: string) => void }) {
  const [query, setQuery] = useState('');
  const [path, setPath] = useState<Folder[]>([]);
  const wanted = query.trim().toLowerCase();
  const shown = playlists.filter(list => list.name.toLowerCase().includes(wanted));
  const open = path.length ? path[path.length - 1].items : tree;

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
          {wanted ? `${shown.length} of ${playlists.length} playlists` : `${playlists.length} playlists. Open a folder, or pick a playlist to hear it on Spotify.`}
        </p>
        <input className="playlist-search" type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search playlists" aria-label="Search playlists by name" />
        {!wanted && path.length > 0 && (
          <nav className="playlist-path" aria-label="Folder path">
            <button type="button" onClick={() => setPath([])}>All folders</button>
            {path.map((folder, depth) => (
              <button type="button" key={depth} aria-current={depth === path.length - 1 ? 'page' : undefined} onClick={() => setPath(path.slice(0, depth + 1))}>
                {folder.name}
              </button>
            ))}
          </nav>
        )}
        {wanted ? (
          shown.length
            ? <ul className="playlist-grid">{shown.map(list => <Card key={list.url} list={list} />)}</ul>
            : <p className="songs-lede">No playlist has that name.</p>
        ) : (
          <ul className="playlist-grid">
            {open.map(item => {
              if (typeof item === 'string') {
                const list = byId.get(item);
                return list ? <Card key={item} list={list} /> : null;
              }
              return (
                <li key={item.name}>
                  <button type="button" className="playlist-folder" onClick={() => setPath([...path, item])}>
                    <span className="playlist-cover" aria-hidden="true">
                      <svg viewBox="0 0 24 24" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 6h6l2 2h10v11H3z" /></svg>
                    </span>
                    <strong>{item.name}</strong>
                    <small>{count(item)} {count(item) === 1 ? 'playlist' : 'playlists'}</small>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        <p className="playlist-credit">Playlists and cover art from <a href="https://open.spotify.com" target="_blank" rel="noreferrer">Spotify</a></p>
      </main>
    </div>
  );
}
