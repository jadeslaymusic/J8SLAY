import { useEffect, useState, type CSSProperties, type MouseEvent } from 'react';
import { songs, type Song } from './songData';

const swatches: Record<string, string> = { Green: '#7fd98a', Blue: '#6f9cff', Purple: '#b48cff', Orange: '#ffa04d', Red: '#ff6b6b', Yellow: '#ffe066', Pink: '#ff7fc9' };
const planetOrder = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto'];
const zodiac = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const views = ['Date', 'Planet', 'House', 'Constellation', 'Color'] as const;
type View = (typeof views)[number];

const ordinal = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
const houseName = (n: number) => `${ordinal(n)} house`;

function tagsFor(song: Song) {
  return [song.planetText ?? song.planets.join(' and '), song.house ? houseName(song.house) : '', song.constellation ?? ''].filter(Boolean);
}

function groupsFor(view: View): { name: string; items: Song[] }[] {
  if (view === 'Date') return [{ name: '', items: songs }];
  const names = view === 'Planet' ? planetOrder : view === 'House' ? Array.from({ length: 12 }, (_, i) => houseName(i + 1)) : view === 'Constellation' ? zodiac : Object.keys(swatches);
  const valuesOf = (song: Song) => view === 'Planet' ? song.planets : view === 'House' ? (song.house ? [houseName(song.house)] : []) : view === 'Constellation' ? (song.constellation ? [song.constellation] : []) : (song.color ? [song.color] : []);
  const groups = names.map(name => ({ name, items: songs.filter(song => valuesOf(song).includes(name)) }));
  return [...groups, { name: 'Still drifting', items: songs.filter(song => valuesOf(song).length === 0) }].filter(group => group.items.length > 0);
}

// The cover, shaded into a sphere. A ring marks the songs tagged Saturn.
function Planet({ song, large }: { song: Song; large?: boolean }) {
  return <span className={`planet ${song.planets.includes('Saturn') || song.planetText?.includes('Saturn') && !song.planetText.includes('maybe') ? 'is-ringed' : ''}`} style={{ '--song-tint': song.color ? swatches[song.color] : '#8f9be0' } as CSSProperties}>
    <img src={`/covers/${song.slug}.jpg`} width="800" height="800" loading={large ? 'eager' : 'lazy'} alt={large ? `Cover for ${song.title}` : ''} />
  </span>;
}

function Tags({ song }: { song: Song }) {
  const tags = tagsFor(song);
  if (!tags.length && !song.color) return null;
  return <ul className="song-tags">
    {tags.map(tag => <li key={tag}>{tag}</li>)}
    {song.color && <li><i style={{ background: swatches[song.color] }} aria-hidden="true" />{song.color}</li>}
  </ul>;
}

export default function Songs({ path, go }: { path: string; go: (to: string) => void }) {
  const [view, setView] = useState<View>('Date');
  const slug = path.split('/')[2];
  const index = songs.findIndex(song => song.slug === slug);
  const song = songs[index];

  useEffect(() => {
    const before = document.title;
    document.title = song ? `${song.title} — J8SLAY` : 'Songs — J8SLAY';
    return () => { document.title = before; };
  }, [song]);

  const link = (to: string) => ({
    href: to,
    onClick: (event: MouseEvent) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      go(to);
    },
  });

  return <div className="site-shell songs-shell">
    <a className="skip-link" href="#songs">Skip to songs</a>
    <header className="songs-nav">
      <a className="wordmark" {...link('/')}>J8SLAY<span> ✳</span></a>
      {slug ? <a {...link('/songs')}>All songs</a> : <a {...link('/')}>Back to the universe</a>}
    </header>
    {song
      ? <main id="songs" className="song-page" key={song.slug}>
          <div className="song-world"><Planet song={song} large /></div>
          <div className="song-detail">
            <h1>{song.title}</h1>
            <p className="song-date">{song.date}</p>
            <Tags song={song} />
            {song.caption && <p className="song-caption">{song.caption}</p>}
            <iframe className="song-player" title={`Play ${song.title}`} src={`https://www.bandlab.com/embed/?id=${song.embed}`} allow="autoplay" />
            {song.credit && <p className="song-credit">{song.credit}</p>}
            <p className="song-out"><a href={song.bandlab} target="_blank" rel="noreferrer">Open on BandLab</a></p>
          </div>
          <nav className="song-steps" aria-label="More songs">
            {index > 0 && <a {...link(`/songs/${songs[index - 1].slug}`)}><small>Before</small>{songs[index - 1].title}</a>}
            {index < songs.length - 1 && <a className="song-next" {...link(`/songs/${songs[index + 1].slug}`)}><small>After</small>{songs[index + 1].title}</a>}
          </nav>
        </main>
      : <main id="songs" className="songs-page">
          <h1>Songs in orbit.</h1>
          <p className="songs-lede">{slug ? 'That song isn’t here. These are.' : `${songs.length} raw recordings, 2024 to 2026. Pick a planet to listen.`}</p>
          <div className="songs-views" role="group" aria-label="Arrange songs by">{views.map(item => <button key={item} aria-pressed={view === item} onClick={() => setView(item)}>{item}</button>)}</div>
          {groupsFor(view).map(group => <section key={group.name || 'all'}>
            {group.name && <h2>{group.name}</h2>}
            <ol className="song-grid">{group.items.map(item => <li key={item.slug}><a {...link(`/songs/${item.slug}`)}>
              <Planet song={item} />
              <strong>{item.title}</strong>
            </a><Tags song={item} /></li>)}</ol>
          </section>)}
        </main>}
  </div>;
}
