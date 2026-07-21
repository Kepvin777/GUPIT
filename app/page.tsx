"use client";

import {
  ArrowRight,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  ExternalLink,
  HandHeart,
  Home,
  Landmark,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sprout,
  Store,
  Users,
  X,
  LockKeyhole,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const stats = [
  { value: "416", label: "Jiwa", detail: "Penduduk Gupit" },
  { value: "141", label: "KK", detail: "Kepala keluarga" },
  { value: "5", label: "RT", detail: "Wilayah rukun tetangga" },
  { value: "1", label: "UMKM", detail: "Usaha warga aktif" },
];

const services = [
  {
    icon: FileText,
    title: "Surat Pengantar",
    text: "Ajukan surat pengantar administrasi dengan mudah dan cepat.",
  },
  {
    icon: Users,
    title: "Data Kependudukan",
    text: "Pembaruan data warga, kelahiran, kematian, dan perpindahan.",
  },
  {
    icon: HandHeart,
    title: "Aduan Warga",
    text: "Sampaikan aspirasi dan laporan lingkungan secara langsung.",
  },
];

const news = [
  {
    id: "pembuatan-aquaponik-limbah",
    date: "17 JUL 2026",
    category: "Lingkungan",
    title: "Pembuatan Aquaponik dalam Rangka Pemanfaatan Limbah serta Penghematan Ruang",
    color: "green",
    image: "/images/aquaponik-limbah-gupit.jpeg",
  },
  {
    id: "posyandu-balita-gupit",
    date: "07 JUL 2026",
    category: "Kesehatan",
    title: "Kegiatan Posyandu Balita Dusun Gupit",
    color: "green",
    image: "/images/posyandu-balita.jpeg",
  },
  {
    id: "pelatihan-canva-uajy",
    date: "13 JUL 2026",
    category: "Pelatihan",
    title: "Pelatihan Canva oleh Mahasiswa Universitas Atma Jaya Yogyakarta",
    color: "orange",
    image: "/images/pelatihan-canva-uajy.jpeg",
  },
  {
    id: "musyawarah-kkn-karang-taruna-gupit",
    date: "10 JUL 2026",
    category: "Musyawarah",
    title: "Musyawarah Mahasiswa KKN Universitas Atma Jaya Yogyakarta dengan Karang Taruna Gupit",
    color: "blue",
    image: "/images/musyawarah-karang-taruna-gupit.jpeg",
  },
];

const agenda = [
  {
    id: "posyandu-balita-lansia",
    title: "Posyandu Balita & Lansia",
    date: "2026-07-07",
    time: "07.30 WIB",
    location: "Balai Dusun",
    status: "published",
  },
  {
    id: "musyawarah-warga-bulanan",
    title: "Musyawarah Warga Bulanan",
    date: "2026-07-12",
    time: "19.30 WIB",
    location: "Pendopo Gupit",
    status: "published",
  },
  {
    id: "senam-pasar-minggu",
    title: "Senam dan Pasar Minggu",
    date: "2026-07-20",
    time: "06.30 WIB",
    location: "Lapangan Dusun",
    status: "published",
  },
];

const potentials = [
  { name: "Briket", type: "Produk unggulan", art: "briket", image: "/images/gupit-umkm-briket.png" },
  { name: "UMKM Warga", type: "Usaha lokal", art: "umkm", image: "/images/gupit-landscape.png" },
  { name: "Wisata Alam", type: "Pesona dusun", art: "wisata", image: "/images/gupit-wisata-alam.png" },
];

const hallDesigns = [
  { title: "Tampak Depan", scale: "Skala 1:40", description: "Rancangan fasad utama Balai Dusun dengan karakter atap tradisional dan pembagian struktur bangunan.", preview: "/images/balai-depan.png", pdf: "/documents/desain-balai-tampak-depan.pdf" },
  { title: "Tampak Samping", scale: "Skala 1:40", description: "Tampilan sisi bangunan yang memperlihatkan bentuk atap, teras, dinding, serta elevasi pondasi.", preview: "/images/balai-samping.png", pdf: "/documents/desain-balai-tampak-samping.pdf" },
  { title: "Peta Denah", scale: "Skala 1:80", description: "Susunan ruang Balai Dusun yang mencakup aula utama, teras, toilet, dan hubungan bangunan dengan jalan.", preview: "/images/balai-denah.png", pdf: "/documents/desain-balai-peta-denah.pdf" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [newsItems, setNewsItems] = useState(news);
  const [agendaItems, setAgendaItems] = useState(agenda);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [statValues, setStatValues] = useState(stats.map(() => 0));
  const [potentialIndex, setPotentialIndex] = useState(0);
  const potentialTouch = useRef(0);
  const newsSlider = useRef<HTMLDivElement>(null);

  function movePotential(direction: number) {
    setPotentialIndex((current) => (current + direction + potentials.length) % potentials.length);
  }

  useEffect(() => {
    fetch("/api/articles")
      .then((response) => response.json())
      .then((items) => {
        const published = items
          .filter((item: { status: string }) => item.status === "published")
          .map((item: { id: string; title: string; category: string; date: string; image?: string }, index: number) => ({
            ...item,
            date: new Date(item.date).toLocaleDateString("id-ID", {
              day: "2-digit", month: "short", year: "numeric",
            }).toUpperCase(),
            color: ["green", "orange", "blue"][index % 3],
          }));
        if (published.length) setNewsItems(published);
      })
      .catch(() => {});

    fetch("/api/events")
      .then((response) => response.json())
      .then((items) => {
        const published = items
          .filter((item: { status: string }) => item.status === "published")
          .slice(0, 3);
        if (published.length) setAgendaItems(published);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  useEffect(() => {
    document.body.classList.add("effects-ready");
    const revealItems = document.querySelectorAll(".section, .stats-strip, .potential, footer");
    const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));

    const statsElement = document.querySelector(".stats-strip");
    const statsObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      const started = performance.now();
      const animate = (now: number) => {
        const progress = Math.min((now - started) / 1100, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setStatValues(stats.map((item) => Math.round(Number(item.value) * eased)));
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
      statsObserver.disconnect();
    }, { threshold: .35 });
    if (statsElement) statsObserver.observe(statsElement);

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 35);
      setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0);
      const visual = document.querySelector<HTMLElement>(".hero-visual");
      if (visual && window.innerWidth > 900) visual.style.setProperty("--parallax-y", `${Math.min(window.scrollY * .13, 75)}px`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.body.classList.remove("effects-ready");
      revealObserver.disconnect();
      statsObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <main>
      <div className="scroll-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} />
      <header className={scrolled ? "navbar scrolled" : "navbar"}>
        <a className="brand" href="#beranda" aria-label="Beranda Dusun Gupit">
          <span className="brand-mark crest"><Image src="/images/logo-gunungkidul.png" alt="Logo Kabupaten Gunungkidul" width={48} height={48} priority /></span>
          <span><b>GUPIT</b><small>DUSUN</small></span>
        </a>
        <nav id="main-navigation" className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Navigasi utama">
          <a href="#beranda" onClick={() => setMenuOpen(false)}>Beranda</a>
          <a href="#profil" onClick={() => setMenuOpen(false)}>Profil</a>
          <a href="#layanan" onClick={() => setMenuOpen(false)}>Layanan</a>
          <a href="#kabar" onClick={() => setMenuOpen(false)}>Kabar</a>
          <a href="#potensi" onClick={() => setMenuOpen(false)}>Potensi</a>
          <a href="#desain-balai" onClick={() => setMenuOpen(false)}>Desain Balai</a>
          <a href="/password-checker" onClick={() => setMenuOpen(false)}><LockKeyhole size={15} /> Password Checker</a>
          <a className="nav-cta" href="#kontak" onClick={() => setMenuOpen(false)}>Hubungi Kami</a>
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-expanded={menuOpen} aria-controls="main-navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="beranda">
        <div className="hero-shape shape-one" />
        <div className="hero-shape shape-two" />
        <div className="hero-content">
          <p className="eyebrow"><span /> Selamat datang di</p>
          <h1>Dusun<br /><em>Gupit</em></h1>
          <p className="hero-copy">
            Rumah bagi warga yang guyub, berdaya, dan senantiasa merawat
            warisan alam serta budaya untuk generasi mendatang.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#profil">Jelajahi Gupit <ArrowRight size={18} /></a>
            <a className="text-link" href="#layanan">Layanan warga <ChevronDown size={17} /></a>
          </div>
        </div>
        <div className="hero-visual" aria-hidden="true">
          <Image className="hero-photo" src="/images/gupit-pemandangan-asli.jpeg" alt="Pemandangan perbukitan Dusun Gupit saat matahari terbit" fill priority sizes="(max-width: 900px) 100vw, 52vw" />
        </div>
        <div className="scroll-note"><span /> GULIR UNTUK MENJELAJAH</div>
      </section>

      <section className="stats-strip">
        {stats.map((item, index) => (
          <div className="stat" key={item.label}>
            <p><strong>{statValues[index]}</strong> {item.label}</p>
            <span>{item.detail}</span>
          </div>
        ))}
      </section>

      <section className="intro section" id="profil">
        <div className="section-kicker">Tentang kami</div>
        <div className="intro-grid">
          <div>
            <h2>Tumbuh bersama,<br />melangkah <em>seirama.</em></h2>
          </div>
          <div className="intro-copy">
            <p>
              Terletak di kaki perbukitan Yogyakarta, Gupit adalah dusun
              yang memadukan semangat gotong royong dengan langkah kemajuan.
            </p>
            <p>
              Kami percaya bahwa desa yang kuat lahir dari warga yang saling
              peduli, lingkungan yang terjaga, dan ruang tumbuh bagi setiap generasi.
            </p>
            <a className="under-link" href="#potensi">Kenali dusun kami <ArrowRight size={17} /></a>
          </div>
        </div>
        <div className="values">
          <div><span>01</span><HandHeart /><h3>Guyub</h3><p>Menjunjung kebersamaan dan gotong royong dalam setiap langkah.</p></div>
          <div><span>02</span><Sprout /><h3>Lestari</h3><p>Menjaga alam, budaya, dan kearifan lokal untuk masa depan.</p></div>
          <div><span>03</span><Landmark /><h3>Berdaya</h3><p>Menciptakan kesempatan agar seluruh warga dapat tumbuh mandiri.</p></div>
        </div>
      </section>

      <section className="services section" id="layanan">
        <div className="service-heading">
          <div><div className="section-kicker light">Pelayanan warga</div><h2>Melayani dengan<br /><em>sepenuh hati.</em></h2></div>
          <p>Kini urusan administrasi dusun lebih mudah, transparan, dan dekat dengan warga.</p>
        </div>
        <div className="service-cards">
          {services.map((item, index) => (
            <article key={item.title}>
              <span className="card-number">0{index + 1}</span>
              <item.icon size={30} strokeWidth={1.5} />
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href="#kontak" aria-label={`Buka ${item.title}`}><ArrowRight size={19} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="news section" id="kabar">
        <div className="news-heading">
          <div><div className="section-kicker">Kabar terkini</div><h2>Cerita dari <em>dusun.</em></h2></div>
          <div className="news-controls"><button onClick={() => newsSlider.current?.scrollBy({ left: -360, behavior: "smooth" })} aria-label="Geser kabar ke kiri"><ChevronLeft /></button><button onClick={() => newsSlider.current?.scrollBy({ left: 360, behavior: "smooth" })} aria-label="Geser kabar ke kanan"><ChevronRight /></button></div>
        </div>
        <div className="news-grid" ref={newsSlider}>
          {newsItems.map((item) => (
            <article className="news-card" key={item.title}>
              <div className={`news-art ${item.color}`}>
                {item.image ? <Image src={item.image} alt={`Dokumentasi ${item.title}`} fill sizes="(max-width: 600px) 82vw, 32vw" /> : <>{item.color === "green" && <><Users size={58} /><Sprout size={42} /></>}{item.color === "orange" && <><Store size={58} /><span className="product-dot" /></>}{item.color === "blue" && <><HandHeart size={58} /><span className="health-plus">+</span></>}</>}
              </div>
              <div className="news-meta"><span>{item.category}</span><time>{item.date}</time></div>
              <h3>{item.title}</h3>
              <a href={`/kabar/${item.id}`}>Baca cerita <ArrowRight size={16} /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="potential" id="potensi">
        <div className="potential-copy">
          <div className="section-kicker light">Potensi lokal</div>
          <h2>Dari tanah sendiri,<br />untuk <em>negeri.</em></h2>
          <p>Hasil bumi, kerajinan, dan tangan-tangan terampil warga menjadi denyut ekonomi Gupit.</p>
          <div className="potential-tags">
            <span><Sprout /> Pertanian</span><span><Store /> UMKM</span><span><Home /> Wisata</span>
          </div>
        </div>
        <div className="potential-visual" onTouchStart={(event) => { potentialTouch.current = event.touches[0].clientX; }} onTouchEnd={(event) => { const distance = event.changedTouches[0].clientX - potentialTouch.current; if (Math.abs(distance) > 45) movePotential(distance > 0 ? -1 : 1); }}>
          <div className="potential-track" style={{ transform: `translateX(-${potentialIndex * 100}%)` }}>
            {potentials.map((item) => (
              <div className={`potential-slide ${item.art}`} key={item.name}>
                <Image className="potential-photo" src={item.image} alt={`${item.name} Dusun Gupit`} fill sizes="(max-width: 900px) 100vw, 50vw" />
                <div className="potential-caption"><p>{item.type}</p><strong>{item.name}</strong></div>
              </div>
            ))}
          </div>
          <button className="potential-arrow previous" onClick={() => movePotential(-1)} aria-label="Potensi sebelumnya"><ChevronLeft /></button>
          <button className="potential-arrow next" onClick={() => movePotential(1)} aria-label="Potensi berikutnya"><ChevronRight /></button>
          <div className="potential-dots" aria-label="Posisi slide">{potentials.map((item, index) => <button className={index === potentialIndex ? "active" : ""} onClick={() => setPotentialIndex(index)} aria-label={`Tampilkan ${item.name}`} key={item.name} />)}</div>
        </div>
      </section>

      <section className="hall-design section" id="desain-balai">
        <div className="hall-design-heading">
          <div><div className="section-kicker">Rencana pembangunan</div><h2>Desain <em>Balai Dusun.</em></h2></div>
          <p>Dokumentasi rancangan Balai Dusun Gupit sebagai ruang bersama untuk musyawarah, pelayanan, dan kegiatan warga.</p>
        </div>
        <div className="hall-design-grid">
          {hallDesigns.map((design) => (
            <article className="hall-design-card" key={design.title}>
              <a className="hall-design-preview" href={design.pdf} target="_blank" rel="noreferrer" aria-label={`Buka PDF ${design.title}`}>
                <Image src={design.preview} alt={`Gambar desain Balai Dusun - ${design.title}`} fill sizes="(max-width: 900px) 100vw, 33vw" />
                <span><ExternalLink /> Buka gambar lengkap</span>
              </a>
              <div className="hall-design-copy"><small>{design.scale}</small><h3>{design.title}</h3><p>{design.description}</p><a href={design.pdf} target="_blank" rel="noreferrer">Lihat PDF <ExternalLink /></a></div>
            </article>
          ))}
        </div>
      </section>

      <section className="agenda section">
        <div>
          <div className="section-kicker">Agenda warga</div>
          <h2>Temui kami di<br /><em>kegiatan berikutnya.</em></h2>
        </div>
        <div className="agenda-list">
          {agendaItems.map((item) => {
            const date = new Date(item.date);
            return (
              <div key={item.id}>
                <time><b>{date.toLocaleDateString("id-ID", { day: "2-digit" })}</b>{date.toLocaleDateString("id-ID", { month: "short" }).toUpperCase()}</time>
                <span><small>{item.time} - {item.location}</small><strong>{item.title}</strong></span>
                <CalendarDays />
              </div>
            );
          })}
        </div>
      </section>

      <footer id="kontak">
        <div className="footer-main">
          <div className="footer-brand"><span className="brand-mark crest"><Image src="/images/logo-gunungkidul.png" alt="Logo Kabupaten Gunungkidul" width={58} height={58} /></span><h2>Mari tumbuh<br /><em>bersama.</em></h2></div>
          <div className="footer-contact">
            <p><MapPin /> Dusun Gupit, Gedangsari,<br />Gunungkidul, DI Yogyakarta 55812</p>
            <p><Phone /> (0274) 391 248</p>
            <p><Mail /> dusungupit@gmail.com</p>
          </div>
          <div className="footer-action">
            <p>Punya pertanyaan atau aspirasi?</p>
            <a className="button cream" href="https://wa.me/6281234567890"><MessageCircle size={18} /> Hubungi lewat WhatsApp</a>
          </div>
        </div>
        <div className="footer-bottom"><span>© 2026 Dusun Gupit</span><span>Dibuat dengan gotong royong.</span></div>
      </footer>
    </main>
  );
}
