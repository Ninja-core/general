import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BLOG_ARTICLES } from '../data/editorial';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { SeoHead } from '../components/SeoHead';
import { ShahAli } from '../config/shopConfig';
import { handleImageError } from '../config/images';

export const Blog: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  if (slug) {
    const article = BLOG_ARTICLES.find(a => a.slug === slug);
    if (!article) {
      return (
        <main className="py-20 text-center px-4">
          <h1 className="font-serif text-2xl font-bold text-[#12372A] mb-3">
            Article Not Found
          </h1>
          <Link to="/blog" className="text-sm font-semibold text-[#E87722] underline">
            Back to All Guides
          </Link>
        </main>
      );
    }

    const recommended = PRODUCTS.filter(p =>
      p.tags.some(t => article.relatedTags.includes(t.toLowerCase()))
    ).slice(0, 5);

    return (
      <main className="py-8 sm:py-12 pb-20 max-w-5xl mx-auto px-4 sm:px-6">
        <SeoHead title={`${article.title} | ${ShahAli} Blog`} description={article.excerpt} />

        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12372A] hover:text-[#E87722] mb-5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Devotional Guides</span>
        </Link>

        <article className="bg-[#FFFDF8] rounded-3xl border border-[#E8E1D3] overflow-hidden">
          <img
            src={article.coverImage}
            alt={article.coverAlt}
            width={1200}
            height={630}
            loading="lazy"
            onError={handleImageError}
            className="w-full aspect-[1200/630] object-cover bg-[#F7F1E4]"
          />
          <div className="p-6 sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#9C4221] mb-3">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.category}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#12372A] leading-tight mb-4">
              {article.title}
            </h1>

            <p className="text-sm sm:text-base text-[#26352D]/85 leading-relaxed mb-8 pb-6 border-b border-[#F0EAE0]">
              {article.excerpt}
            </p>

            <div className="space-y-7">
              {article.sections.map(sec => (
                <section key={sec.heading}>
                  <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#12372A] mb-2">
                    {sec.heading}
                  </h2>
                  <p className="text-sm sm:text-base text-[#26352D]/85 leading-relaxed">
                    {sec.body}
                  </p>
                  {sec.bullets && (
                    <ul className="mt-3 space-y-2">
                      {sec.bullets.map(b => (
                        <li key={b} className="flex items-start gap-2 text-sm text-[#12372A]">
                          <CheckCircle2 className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </article>

        {recommended.length > 0 && (
          <section className="mt-12">
            <h2 className="font-serif text-2xl font-bold text-[#12372A] mb-5">
              Essentials Mentioned in This Guide
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
              {recommended.map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </section>
        )}
      </main>
    );
  }

  return (
    <main className="py-8 sm:py-12 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 min-h-[70vh]">
      <SeoHead
        title={`Festival Guides & Attar Journal | ${ShahAli} Jammu`}
        description={`Festival checklists for Ramzan, Diwali, Navratri and guides on choosing pure alcohol-free Kannauj attars in Jammu.`}
      />

      <div className="max-w-2xl mb-8">
        <span className="text-[11px] font-bold tracking-[0.18em] text-[#9C4221] uppercase block mb-1">
          {ShahAli.toUpperCase()} JOURNAL
        </span>
        <h1 className="font-serif text-2xl sm:text-4xl font-bold text-[#12372A] mb-2">
          Festival Checklists &amp; Fragrance Guides
        </h1>
        <p className="text-sm sm:text-base text-[#26352D]/80">
          Practical guides for families in Jammu preparing for Ramzan, Eid, Urs, Navratri, Diwali, and Vaishno Devi Yatra.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOG_ARTICLES.map(post => (
          <Link
            key={post.id}
            to={`/blog/${post.slug}`}
            className="group bg-[#FFFDF8] rounded-2xl border border-[#E8E1D3] overflow-hidden hover:shadow-md transition-all flex flex-col"
          >
            <img
              src={post.coverImage}
              alt={post.coverAlt}
              width={1200}
              height={630}
              loading="lazy"
              onError={handleImageError}
              className="w-full aspect-[1200/630] object-cover bg-[#F7F1E4]"
            />
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#9C4221] mb-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{post.category}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
                <h2 className="font-serif text-xl font-bold text-[#12372A] group-hover:text-[#E87722] transition-colors mb-2">
                  {post.title}
                </h2>
                <p className="text-sm text-[#26352D]/80">{post.excerpt}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#12372A] mt-4">
                <span>Read Full Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
};
