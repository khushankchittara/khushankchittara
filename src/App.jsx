import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  Link,
  useLocation,
} from "react-router-dom";
import "./App.css";

// All image files below are available in src/assets/.
import homePortrait from "./assets/khushan1.jpg";
import aboutPortrait from "./assets/khushank.jpg";
import sehlaangaArtwork from "./assets/song.jpg";
import hanumanChalisaArtwork from "./assets/song1.jpg";
import musicArtwork from "./assets/song2.jpg";
import beautyQueenArtwork from "./assets/song3.jpg";

const youtubeSearch = (query) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(
    `Khushank Chittara ${query}`
  )}`;

const songs = [
  {
    title: "Tera Hone Laga",
    year: "2026",
    image: musicArtwork,
    youtube: youtubeSearch("Tera Hone Laga"),
    type: "Latest Release",
  },
  {
    title: "Tera Hua",
    year: "2025",
    image: homePortrait,
    youtube: youtubeSearch("Tera Hua"),
    type: "Original Song",
  },
  {
    title: "Sehlaanga",
    year: "2025",
    image: sehlaangaArtwork,
    youtube: youtubeSearch("Sehlaanga"),
    type: "Debut Release",
  },
  {
    title: "Beauty Queen",
    year: "2025",
    image: beautyQueenArtwork,
    youtube: youtubeSearch("Beauty Queen"),
    type: "Original Song",
  },
];

// Replace these general profile links with the artist's exact profile URLs
// when the official account links are available.
const socials = [
  ["Instagram", "https://www.instagram.com/"],
  ["YouTube", "https://www.youtube.com/"],
  ["Facebook", "https://www.facebook.com/"],
];

function Header() {
  const [open, setOpen] = useState(false);
  const links = [
    ["Home", "/"],
    ["About", "/about"],
    ["Music", "/music"],
    ["Videos", "/videos"],
    ["Gallery", "/gallery"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="header">
      <Link className="brand" to="/" onClick={() => setOpen(false)}>
        KHUSHANK <span>CHITTARA</span>
        <small>SINGER • SONGWRITER • LYRICIST</small>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label="Toggle navigation menu"
        aria-expanded={open}
      >
        {open ? "✕" : "☰"}
      </button>

      <nav className={open ? "nav nav-open" : "nav"}>
        {links.map(([label, path]) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            onClick={() => setOpen(false)}
          >
            {label}
          </NavLink>
        ))}
        <Link className="nav-book" to="/contact" onClick={() => setOpen(false)}>
          BOOK NOW ↗
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <Link className="footer-brand" to="/">
        KHUSHANK <span>CHITTARA</span>
      </Link>
      <p>Born to Singing, Built to Inspire.</p>
      <div className="socials">
        {socials.map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noreferrer">
            {name}
          </a>
        ))}
      </div>
      <small>
        © {new Date().getFullYear()} Khushank Chittara. All rights reserved.
      </small>
    </footer>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <span className="eyebrow">{eyebrow}</span>
      <h1>{title}</h1>
      {text && <p>{text}</p>}
    </section>
  );
}

function SongCard({ song }) {
  return (
    <article className="song-card">
      <a
        className="song-cover"
        href={song.youtube}
        target="_blank"
        rel="noreferrer"
        aria-label={`Find ${song.title} on YouTube`}
      >
        <img src={song.image} alt={`${song.title} artwork`} loading="lazy" />
        <span className="play-mark">▶</span>
      </a>
      <div className="song-info">
        <span>
          {song.type} · {song.year}
        </span>
        <h3>{song.title}</h3>
        <a href={song.youtube} target="_blank" rel="noreferrer">
          LISTEN ON YOUTUBE ↗
        </a>
      </div>
    </article>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">THE OFFICIAL ARTIST WEBSITE</span>
          <h1>
            KHUSHANK
            <br />
            <em>CHITTARA</em>
          </h1>
          <p className="hero-role">
            SINGER <b>•</b> SONGWRITER <b>•</b> LYRICIST
          </p>
          <p className="hero-desc">
            Music is more than a sound. It is emotion, expression and a story
            waiting to be heard.
          </p>
          <div className="actions">
            <Link className="button button-gold" to="/music">
              EXPLORE MY MUSIC ↗
            </Link>
            <Link className="button button-outline" to="/about">
              MY STORY
            </Link>
          </div>
        </div>

        <div className="hero-photo">
          <img src={homePortrait} alt="Khushank Chittara" />
          <div className="photo-caption">MUSIC · EMOTIONS · MEMORIES</div>
        </div>
        <div className="hero-watermark">KC</div>
      </section>

      <section className="section latest">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FRESH FROM THE STUDIO</span>
            <h2>
              Latest <em>Release</em>
            </h2>
          </div>
          <Link to="/music" className="text-link">
            VIEW ALL MUSIC ↗
          </Link>
        </div>

        <div className="featured-release">
          <img src={musicArtwork} alt="Khushank Chittara music artwork" />
          <div>
            <span className="eyebrow">LATEST RELEASE · 2026</span>
            <h3>Tera Hone Laga</h3>
            <p>A song by Khushank Chittara.</p>
            <p className="credits">
              Singer · Composer · Lyrics: Khushank Chittara
              <br />
              Music &amp; Mix Mastering: Moonlight Studio
            </p>
            <a
              className="button button-gold"
              href={songs[0].youtube}
              target="_blank"
              rel="noreferrer"
            >
              FIND ON YOUTUBE ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">THE MUSIC</span>
            <h2>
              Songs that tell <em>stories</em>
            </h2>
          </div>
          <Link to="/music" className="text-link">
            ALL FOUR SONGS ↗
          </Link>
        </div>
        <div className="song-grid">
          {songs.map((song) => (
            <SongCard key={song.title} song={song} />
          ))}
        </div>
      </section>

      <section className="quote-band">
        <span>“</span>
        <p>
          My goal is to reach more hearts and bring joy through meaningful
          songs.
        </p>
        <small>— KHUSHANK CHITTARA</small>
      </section>

      <section className="section home-cta">
        <span className="eyebrow">LET'S MAKE SOMETHING MEMORABLE</span>
        <h2>
          Looking for live music
          <br />
          <em>for your special occasion?</em>
        </h2>
        <Link className="button button-gold" to="/contact">
          CONTACT FOR BOOKINGS ↗
        </Link>
      </section>
    </>
  );
}

function About() {
  return (
    <>
      <PageIntro
        eyebrow="GET TO KNOW THE ARTIST"
        title={
          <>
            My Story, My <em>Music</em>
          </>
        }
        text="A journey shaped by passion, practice and the power of music."
      />

      <section className="about-layout section">
        <div className="about-photo">
          <img
            src={aboutPortrait}
            alt="Khushank Chittara playing guitar"
            loading="lazy"
          />
        </div>
        <div className="about-copy">
          <span className="eyebrow">HEY, I'M KHUSHANK</span>
          <h2>
            Born to Singing,
            <br />
            <em>Built to Inspire.</em>
          </h2>
          <p>
            I am Khushank Chittara, a singer, lyricist and composer from Beawar,
            Rajasthan. Music has been a meaningful part of my life, giving me a
            way to express emotions and connect with people.
          </p>

          <div className="timeline">
            <div>
              <b>EARLY LIFE</b>
              <p>
                Born in Beawar, Rajasthan, a small and peaceful town that
                nurtured the roots of my musical journey.
              </p>
            </div>
            <div>
              <b>EDUCATION</b>
              <p>
                Completed a Bachelor of Arts (BA) from MLSU University. During
                my college years, music became more than a passion; it became a
                calling.
              </p>
            </div>
            <div>
              <b>MUSIC &amp; SONGWRITING</b>
              <p>
                For over eight years, I have been immersed in singing and
                writing lyrics inspired by emotions and life.
              </p>
            </div>
            <div>
              <b>CLASSICAL TRAINING</b>
              <p>
                Undertook one year of classical music training to develop vocal
                strength and versatility.
              </p>
            </div>
            <div>
              <b>FIRST RELEASES</b>
              <p>
                Started my release journey with “Sehlaanga”, followed by “Beauty
                Queen” on YouTube.
              </p>
            </div>
            <div>
              <b>A SPECIAL MILESTONE</b>
              <p>
                On 6 May 2025, I was honoured to sing the Hanuman Chalisa,
                launched by T-Series Bhakti Sagar.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Music() {
  return (
    <>
      <PageIntro
        eyebrow="ORIGINALS & RELEASES"
        title={
          <>
            Feel the <em>Music</em>
          </>
        }
        text="Explore my songs, each carrying its own emotion and story."
      />
      <section className="section">
        <div className="song-grid">
          {songs.map((song) => (
            <SongCard key={song.title} song={song} />
          ))}
        </div>
      </section>
    </>
  );
}

function Videos() {
  const videos = [
    { title: "Tera Hone Laga", image: musicArtwork },
    { title: "Tera Hua", image: homePortrait },
    { title: "Sehlaanga", image: sehlaangaArtwork },
    { title: "Beauty Queen", image: beautyQueenArtwork },
    { title: "Hanuman Chalisa", image: hanumanChalisaArtwork },
  ];

  return (
    <>
      <PageIntro
        eyebrow="WATCH & LISTEN"
        title={
          <>
            Music in <em>Motion</em>
          </>
        }
        text="Explore Khushank Chittara's songs and videos on YouTube."
      />
      <section className="section video-section">
        <div className="song-grid">
          {videos.map((video) => (
            <article className="song-card" key={video.title}>
              <a
                className="song-cover"
                href={youtubeSearch(video.title)}
                target="_blank"
                rel="noreferrer"
                aria-label={`Search YouTube for ${video.title}`}
              >
                <img src={video.image} alt={`${video.title} thumbnail`} loading="lazy" />
                <span className="play-mark">▶</span>
              </a>
              <div className="song-info">
                <span>KHUSHANK CHITTARA</span>
                <h3>{video.title}</h3>
                <a href={youtubeSearch(video.title)} target="_blank" rel="noreferrer">
                  WATCH ON YOUTUBE ↗
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="hint">
          YouTube video IDs were not included in the supplied project, so these
          links open the relevant YouTube search instead of displaying a
          non-working embedded player.
        </p>
      </section>
    </>
  );
}

function Gallery() {
  const photos = [
    { src: homePortrait, alt: "Khushank Chittara portrait" },
    { src: aboutPortrait, alt: "Khushank Chittara with guitar" },
    { src: sehlaangaArtwork, alt: "Sehlaanga music artwork" },
    { src: hanumanChalisaArtwork, alt: "Hanuman Chalisa music artwork" },
    { src: musicArtwork, alt: "Khushank Chittara music poster" },
    { src: beautyQueenArtwork, alt: "Beauty Queen music artwork" },
  ];

  return (
    <>
      <PageIntro
        eyebrow="BEHIND THE MUSIC"
        title={
          <>
            Moments & <em>Memories</em>
          </>
        }
        text="A glimpse into my musical journey, performances and releases."
      />
      <section className="section gallery-grid">
        {photos.map((photo, index) => (
          <div className="gallery-item" key={`${photo.alt}-${index}`}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
          </div>
        ))}
      </section>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageIntro
        eyebrow="LET'S CONNECT"
        title={
          <>
            Make it a <em>Musical Moment</em>
          </>
        }
        text="For live performances, collaborations and booking enquiries, get in touch."
      />
      <section className="section contact-layout">
        <div>
          <span className="eyebrow">BOOKINGS &amp; ENQUIRIES</span>
          <h2>
            Let's create
            <br />
            <em>something unforgettable.</em>
          </h2>
          <p>
            Available for live singing performances, private celebrations,
            weddings, acoustic sessions and special events.
          </p>
          <a className="contact-line" href="tel:+919214513844">
            PHONE / WHATSAPP <b>+91 92145 13844 ↗</b>
          </a>
          <a className="contact-line" href="mailto:hello@khushankchittara.com">
            EMAIL <b>hello@khushankchittara.com ↗</b>
          </a>
          <div className="socials">
            {socials.map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer">
                {name} ↗
              </a>
            ))}
          </div>
        </div>
        <div className="contact-card">
          <span>KC</span>
          <h3>Khushank Chittara</h3>
          <p>Singer · Songwriter · Lyricist</p>
          <p>“Born to Singing, Built to Inspire.”</p>
        </div>
      </section>
    </>
  );
}

function Layout() {
  const location = useLocation();

  return (
    <>
      <Header />
      <main key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/music" element={<Music />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
