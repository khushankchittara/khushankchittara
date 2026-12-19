
import { useState } from 'react'
import {
  ArrowUpRight,
  Play,
  Menu,
  X,
  Camera,
  Video,
  Music2,
  Headphones,
  ChevronDown
} from 'lucide-react'

import './App.css'

const songs = [
  {
    title: 'Tera Hone Laga',
    type: 'Latest Release',
    year: '2026',
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=900'
  },
  {
    title: 'Tera Hua',
    type: 'Romantic Single',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900'
  },
  {
    title: 'Sehlaanga',
    type: 'Single',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?w=900'
  }
]

const navigation = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Music', '#music'],
  ['Videos', '#videos'],
  ['Gallery', '#gallery']
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main>

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo">
          KHUSHANK<span>.</span>
          <small>CHITTARA</small>
        </a>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {navigation.map(([name, link]) => (
            <a
              key={name}
              href={link}
              onClick={() => setMenuOpen(false)}
            >
              {name}
            </a>
          ))}

          <a href="#contact" className="nav-booking">
            LET'S CONNECT <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            <span />
            INDEPENDENT ARTIST · SINGER · SONGWRITER
          </p>

          <h1>
            FEEL THE
            <br />
            <span>MUSIC.</span>
          </h1>

          <p className="hero-description">
            Every song tells a story.
            <br />
            Every melody carries a feeling.
          </p>

          <div className="hero-actions">
            <a href="#music" className="gold-button">
              <Play size={16} fill="currentColor" />
              EXPLORE MUSIC
            </a>

            <a href="#about" className="text-button">
              DISCOVER MY STORY
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="hero-bottom">
          <span>KHUSHANK CHITTARA</span>

          <span>
            SCROLL TO EXPLORE
            <ChevronDown size={15} />
          </span>

          <span>INDIA · MUSIC & SOUL</span>
        </div>
      </section>

      {/* LATEST RELEASE */}
      <section className="section release-section" id="music">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE SOUND OF NOW</p>
            <h2>
              Latest <span>Release.</span>
            </h2>
          </div>

          <a href="#discography" className="outline-link">
            ALL MUSIC <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="release-card">
          <img
            src={songs[0].image}
            alt="Tera Hone Laga music release"
          />

          <div className="release-info">
            <span className="release-tag">
              NEW RELEASE · 2026
            </span>

            <h3>Tera Hone Laga</h3>

            <p>
              A melody of love, emotions and unforgettable moments.
            </p>

            <div className="song-credits">
              <span>SINGER</span>
              <strong>Khushank Chittara</strong>

              <span>COMPOSER & LYRICS</span>
              <strong>Khushank Chittara</strong>

              <span>MUSIC & MIX MASTERING</span>
              <strong>Moonlight Studio</strong>
            </div>

            <a href="#contact" className="gold-button">
              <Play size={15} fill="currentColor" />
              LISTEN NOW
            </a>
          </div>
        </div>
      </section>

      {/* MUSIC COLLECTION */}
      <section className="section music-section" id="discography">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MELODIES THAT STAY</p>
            <h2>
              My <span>Music.</span>
            </h2>
          </div>

          <Music2 size={30} className="gold-icon" />
        </div>

        <div className="song-grid">
          {songs.map((song, index) => (
            <article className="song-card" key={song.title}>
              <div className="song-image">
                <img src={song.image} alt={song.title} />

                <span className="song-number">
                  0{index + 1}
                </span>

                <a
                  href="#contact"
                  className="song-play"
                  aria-label={`Explore ${song.title}`}
                >
                  <Play fill="currentColor" size={20} />
                </a>
              </div>

              <p>{song.type} · {song.year}</p>
              <h3>{song.title}</h3>
            </article>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1000"
            alt="Musician performing"
          />

          <span className="image-caption">
            MUSIC IS MY LANGUAGE.
          </span>
        </div>

        <div className="about-content">
          <p className="eyebrow">BEHIND THE MELODIES</p>

          <h2>
            More Than
            <br />
            <span>Just Music.</span>
          </h2>

          <p>
            I am Khushank Chittara, a singer and songwriter
            driven by emotions, melodies and stories.
            My music is a reflection of the feelings
            that words sometimes cannot express.
          </p>

          <a href="#contact" className="text-button">
            GET TO KNOW ME
            <ArrowUpRight size={16} />
          </a>
        </div>
      </section>

      {/* VIDEOS */}
      <section className="section video-section" id="videos">
        <div className="section-heading">
          <div>
            <p className="eyebrow">WATCH & EXPERIENCE</p>
            <h2>
              Visual <span>Stories.</span>
            </h2>
          </div>

          <Video size={30} className="gold-icon" />
        </div>

        <a href="#contact" className="video-placeholder">
          <Play size={42} fill="currentColor" />
          <span>OFFICIAL MUSIC VIDEOS</span>
        </a>
      </section>

      {/* BOOKING */}
      <section className="booking-section" id="contact">
        <p className="eyebrow">
          LET'S CREATE SOMETHING MEMORABLE
        </p>

        <h2>
          Music brings
          <br />
          <span>us together.</span>
        </h2>

        <p>
          For live shows, collaborations and bookings.
        </p>

        <a
          href="mailto:booking@khushankchittara.com"
          className="gold-button"
        >
          BOOK KHUSHANK
          <ArrowUpRight size={17} />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="footer" id="gallery">
        <a href="#home" className="logo">
          KHUSHANK<span>.</span>
          <small>CHITTARA</small>
        </a>

        <p>MADE OF MUSIC. BUILT ON EMOTIONS.</p>

        <div className="social-links">
          <a
            href="https://instagram.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <Camera />
          </a>

          <a
            href="https://youtube.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
          >
            <Video />
          </a>

          <a href="#music" aria-label="Music">
            <Headphones />
          </a>
        </div>

        <small>
          © 2026 KHUSHANK CHITTARA. ALL RIGHTS RESERVED.
        </small>
      </footer>

    </main>
  )
}

export default App
