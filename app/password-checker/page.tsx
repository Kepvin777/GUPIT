"use client";

import { ArrowLeft, Check, Clipboard, Clock3, Eye, EyeOff, Lightbulb, LockKeyhole, RefreshCw, ShieldCheck, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

const pools = {
  upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lower: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  symbols: "!@#$%^&*()_-+=?",
};

function scorePassword(password: string) {
  if (!password) return 0;
  let score = password.length < 8 ? Math.round((password.length / 8) * 10) : 10;
  if (password.length >= 12) score += 10;
  if (password.length >= 16) score += 10;
  if (password.length >= 20) score += 10;
  const tests = [/[a-z]/.test(password), /[A-Z]/.test(password), /[0-9]/.test(password), /[!@#$%^&*()_\-+=[\]{}|;:,.<>?~`\\/'"]/.test(password)];
  score += tests[0] ? 10 : 0;
  score += tests[1] ? 15 : 0;
  score += tests[2] ? 15 : 0;
  score += tests[3] ? 20 : 0;
  const variety = tests.filter(Boolean).length;
  if (variety >= 3) score += 5;
  if (variety === 4) score += 5;
  if (/^[0-9]+$/.test(password)) score -= 25;
  if (/^[a-zA-Z]+$/.test(password)) score -= 15;
  if (/\s/.test(password)) score -= 10;
  if (/(.)\1{2,}/.test(password)) score -= 10;
  if (/0123|1234|2345|3456|4567|5678|6789|7890|abcd|qwer|asdf|zxcv/i.test(password)) score -= 10;
  return Math.max(0, Math.min(100, score));
}

function randomIndex(max: number) {
  const values = new Uint32Array(1);
  const limit = Math.floor(0xffffffff / max) * max;
  do crypto.getRandomValues(values); while (values[0] >= limit);
  return values[0] % max;
}

type HistoryEntry = { id: number; score: number; tier: string; color: string; time: Date };

export default function PasswordCheckerPage() {
  const [password, setPassword] = useState("");
  const [visible, setVisible] = useState(false);
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({ upper: true, lower: true, numbers: true, symbols: true });
  const [generated, setGenerated] = useState("");
  const [notice, setNotice] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const score = useMemo(() => scorePassword(password), [password]);
  const criteria = [
    [password.length >= 12, "Minimal 12 karakter"],
    [/[a-z]/.test(password), "Mengandung huruf kecil"],
    [/[A-Z]/.test(password), "Mengandung huruf besar"],
    [/[0-9]/.test(password), "Mengandung angka"],
    [/[!@#$%^&*()_\-+=[\]{}|;:,.<>?~`\\/'"]/.test(password), "Mengandung simbol"],
    [password.length > 0 && !/\s/.test(password), "Tidak mengandung spasi"],
  ] as const;
  const tier = !password ? { label: "Belum diperiksa", color: "#9aa59e" } : score <= 30 ? { label: "Lemah", color: "#d9534f" } : score <= 60 ? { label: "Sedang", color: "#dc8a16" } : score <= 80 ? { label: "Kuat", color: "#54834c" } : { label: "Sangat kuat", color: "#2f6fed" };

  useEffect(() => {
    if (!password) return;
    const timer = window.setTimeout(() => {
      setHistory((items) => [{ id: Date.now(), score, tier: tier.label, color: tier.color, time: new Date() }, ...items].slice(0, 5));
    }, 1200);
    return () => window.clearTimeout(timer);
  }, [password, score, tier.color, tier.label]);

  function showNotice(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function generate() {
    const active = Object.entries(options).filter(([, enabled]) => enabled).map(([key]) => pools[key as keyof typeof pools]);
    if (!active.length) return;
    const combined = active.join("");
    const chars = active.map((pool) => pool[randomIndex(pool.length)]);
    while (chars.length < length) chars.push(combined[randomIndex(combined.length)]);
    for (let index = chars.length - 1; index > 0; index--) {
      const target = randomIndex(index + 1);
      [chars[index], chars[target]] = [chars[target], chars[index]];
    }
    setGenerated(chars.join(""));
  }

  async function copyGenerated() {
    if (!generated) return;
    try {
      await navigator.clipboard.writeText(generated);
      showNotice("Password berhasil disalin");
    } catch {
      const field = document.createElement("textarea");
      field.value = generated;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      showNotice(copied ? "Password berhasil disalin" : "Gagal menyalin, silakan salin manual");
    }
  }

  function toggleOption(key: keyof typeof options) {
    const enabledCount = Object.values(options).filter(Boolean).length;
    if (options[key] && enabledCount === 1) return;
    setOptions({ ...options, [key]: !options[key] });
  }

  return (
    <main className="password-page">
      <header className="password-nav">
        <Link href="/" className="password-back"><ArrowLeft size={17} /> Kembali ke beranda</Link>
        <span><LockKeyhole size={15} /> 100% lokal — password tidak dikirim ke server</span>
      </header>

      <section className="password-shell">
        <div className="password-title"><span><ShieldCheck /></span><div><p>Alat keamanan digital</p><h1>Password Checker</h1><small>Periksa kekuatan password dan buat password aman untuk akun Anda.</small></div></div>
        <div className="password-layout">
          <div className="password-main">
            <section className={score > 80 ? "password-panel password-celebrate" : "password-panel"}>
              <h2>Kekuatan password</h2>
              <label htmlFor="password-value">Masukkan password untuk dianalisis</label>
              <div className="password-input"><input id="password-value" type={visible ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Ketik atau tempel password..." autoComplete="new-password" spellCheck={false} /><button onClick={() => setVisible(!visible)} aria-label={visible ? "Sembunyikan password" : "Tampilkan password"}>{visible ? <EyeOff /> : <Eye />}</button></div>
              <div className="password-strength"><strong style={{ color: tier.color }}>{tier.label}</strong><span>{password ? `${score}/100` : "—/100"}</span></div>
              <div className="password-meter"><span style={{ width: `${score}%`, background: tier.color }} /></div>
              {score > 80 && <div className="confetti" aria-hidden="true">{Array.from({ length: 14 }, (_, index) => <i key={index} />)}</div>}
            </section>

            <section className="password-panel"><h2>Analisis</h2><div className="password-analysis"><div><h3>Kriteria</h3>{criteria.map(([met, text]) => <p className={met ? "met" : ""} key={text}>{met ? <Check /> : <X />} {text}</p>)}</div><div><h3>Rekomendasi</h3>{!password ? <p>Mulai ketik password untuk melihat rekomendasi.</p> : criteria.every(([met]) => met) ? <p className="positive"><ShieldCheck /> Bagus, password memenuhi seluruh kriteria utama.</p> : <ul>{!criteria[0][0] && <li>Gunakan minimal 12 karakter.</li>}{!criteria[2][0] && <li>Tambahkan huruf besar.</li>}{!criteria[3][0] && <li>Tambahkan angka.</li>}{!criteria[4][0] && <li>Tambahkan simbol khusus.</li>}{!criteria[5][0] && <li>Hapus spasi dari password.</li>}</ul>}</div></div></section>
            <section className="password-panel password-history">
              <div className="password-panel-heading"><h2><Clock3 /> Riwayat pemeriksaan</h2><button onClick={() => setHistory([])} disabled={!history.length}><Trash2 /> Hapus</button></div>
              <small>Hanya skor dan waktu yang disimpan sementara. Password asli tidak pernah disimpan.</small>
              {history.length ? <ul>{history.map((item) => <li style={{ borderLeftColor: item.color }} key={item.id}><time>{item.time.toLocaleString("id-ID", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" })}</time><strong>{item.score}/100</strong><span>{item.tier}</span></li>)}</ul> : <p>Belum ada riwayat. Berhenti mengetik sejenak untuk menyimpan hasil pemeriksaan.</p>}
            </section>
          </div>

          <aside className="password-side">
            <section className="password-panel"><h2>Generator password</h2><div className="length-row"><label htmlFor="password-length">Panjang</label><strong>{length}</strong></div><input id="password-length" type="range" min="8" max="32" value={length} onChange={(event) => setLength(Number(event.target.value))} />
              <div className="password-options">{([['upper', 'Huruf besar'], ['lower', 'Huruf kecil'], ['numbers', 'Angka'], ['symbols', 'Simbol']] as const).map(([key, label]) => <label key={key}><input type="checkbox" checked={options[key]} onChange={() => toggleOption(key)} /> {label}</label>)}</div>
              <output className="generated-output">{generated || "Password akan muncul di sini"}</output>
              <div className="generator-actions"><button className="button primary" onClick={generate}><RefreshCw /> Buat</button><button onClick={copyGenerated} disabled={!generated}><Clipboard /> Salin</button></div>
              <button className="use-password" disabled={!generated} onClick={() => { setPassword(generated); setVisible(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Periksa password ini</button>
            </section>
            <section className="password-panel password-tips"><h2><Lightbulb /> Tips keamanan</h2><ul><li>Gunakan password berbeda untuk setiap akun.</li><li>Hindari nama dan tanggal lahir.</li><li>Aktifkan autentikasi dua faktor.</li><li>Simpan password di password manager.</li></ul></section>
          </aside>
        </div>
      </section>
      {notice && <div className="password-toast" role="status">{notice}</div>}
    </main>
  );
}
