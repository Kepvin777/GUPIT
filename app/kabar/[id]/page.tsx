import { getArticles } from "@/lib/articles";
import { ArrowLeft, CalendarDays } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { id: string } }) {
  const articles = await getArticles();
  const article = articles.find((item) => item.id === params.id && item.status === "published");
  if (!article) return {};

  return {
    title: `${article.title} | Kabar Dusun Gupit`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({ params }: { params: { id: string } }) {
  const articles = await getArticles();
  const article = articles.find((item) => item.id === params.id && item.status === "published");
  if (!article) notFound();

  const related = articles
    .filter((item) => item.id !== article.id && item.status === "published")
    .slice(0, 2);

  return (
    <main className="article-page">
      <header className="article-nav">
        <Link className="brand" href="/" aria-label="Beranda Dusun Gupit">
          <span className="brand-mark crest"><Image src="/images/logo-gunungkidul.png" alt="Logo Kabupaten Gunungkidul" width={48} height={48} priority /></span>
          <span><b>GUPIT</b><small>DUSUN</small></span>
        </Link>
        <Link className="article-back" href="/#kabar"><ArrowLeft size={17} /> Kembali ke kabar</Link>
      </header>

      <article className="article-detail">
        <p className="section-kicker">Kabar dusun</p>
        <div className="article-meta-line">
          <span>{article.category}</span>
          <span><CalendarDays size={15} /> {new Date(article.date).toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" })}</span>
        </div>
        <h1>{article.title}</h1>
        <p className="article-lead">{article.excerpt}</p>
        {article.image && <div className="article-photo"><Image src={article.image} alt={`Dokumentasi ${article.title}`} fill sizes="(max-width: 900px) 100vw, 760px" /></div>}
        <div className="article-body">
          <p>
            Informasi ini disampaikan sebagai bagian dari dokumentasi kegiatan dan kabar warga Dusun Gupit. Setiap kegiatan yang berjalan menjadi ruang untuk menjaga kedekatan, memperkuat gotong royong, dan memastikan warga memperoleh informasi yang mudah diakses.
          </p>
          <p>
            Pengelola dusun dapat memperbarui kabar ini melalui dashboard editor agar halaman publik selalu mengikuti informasi terbaru. Warga yang membutuhkan keterangan lanjutan dapat menghubungi pengurus melalui kanal kontak resmi di beranda.
          </p>
        </div>
      </article>

      {related.length > 0 && (
        <section className="article-related">
          <div className="section-kicker">Baca juga</div>
          <div className="related-grid">
            {related.map((item) => (
              <Link href={`/kabar/${item.id}`} key={item.id}>
                <span>{item.category}</span>
                <strong>{item.title}</strong>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
