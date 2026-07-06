import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { insights } from "@/content/insights";
import { ArrowRight, Search, SlidersHorizontal, X } from "lucide-react";

const parseDate = (dateStr: string) => {
  if (/^\d{4}$/.test(dateStr)) {
    return new Date(`${dateStr}-01-01`).getTime();
  }
  return new Date(dateStr).getTime() || 0;
};

const Insights = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedAuthor, setSelectedAuthor] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique authors and categories from insights
  const authors = useMemo(() => {
    return ["All", ...Array.from(new Set(insights.map((i) => i.author)))];
  }, []);

  const categories = useMemo(() => {
    return ["All", ...Array.from(new Set(insights.map((i) => i.category)))];
  }, []);

  // Filter and sort insights (recently published first)
  const filteredInsights = useMemo(() => {
    const sorted = [...insights].sort((a, b) => parseDate(b.date) - parseDate(a.date));

    return sorted.filter((i) => {
      // Filter by author
      if (selectedAuthor !== "All" && i.author !== selectedAuthor) return false;
      // Filter by category
      if (selectedCategory !== "All" && i.category !== selectedCategory) return false;

      // Filter by search query
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        const matchesTitle = i.title.toLowerCase().includes(q);
        const matchesExcerpt = i.excerpt.toLowerCase().includes(q);
        const matchesCategory = i.category.toLowerCase().includes(q);
        const matchesAuthor = i.author.toLowerCase().includes(q);
        const matchesBody = i.body.some((block) =>
          block.type !== "ul"
            ? block.text.toLowerCase().includes(q)
            : block.items.some((item) => item.toLowerCase().includes(q))
        );
        return matchesTitle || matchesExcerpt || matchesCategory || matchesAuthor || matchesBody;
      }

      return true;
    });
  }, [selectedAuthor, selectedCategory, searchQuery]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedAuthor("All");
    setSelectedCategory("All");
  };

  const isFiltered = searchQuery !== "" || selectedAuthor !== "All" || selectedCategory !== "All";

  return (
    <Layout
      navVariant="dark"
      title="Insights"
      description="Long-form essays, opinion pieces and white papers from the Beyond Impact team — on capital, climate, biodiversity, biomanufacturing and the future of food."
    >
      <PageHero
        eyebrow="Insights"
        title={<>Field notes from the <span className="script text-coral">transition</span>.</>}
        sub="Long-form essays, opinion pieces and white papers from the Beyond Impact team — on capital, climate, biodiversity, biomanufacturing and the future of food."
      />

      <section className="bg-clay py-12 md:py-16">
        <div className="container-x">
          {/* Filter & Search Bar */}
          <div className="mb-12 rounded-2xl border border-navy/10 bg-white/50 p-6 md:p-8 backdrop-blur-md">
            <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy/40" />
                <input
                  type="text"
                  placeholder="Search articles by content, tag, or author..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full rounded-xl border border-navy/15 bg-white py-3 pl-11 pr-10 text-sm text-navy outline-none placeholder:text-navy/40 focus:border-coral focus:ring-1 focus:ring-coral transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-navy/40 hover:text-navy transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>

              {/* Select filters */}
              <div className="flex flex-wrap gap-4">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-navy/50 px-1">Filter by Tag</span>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none cursor-pointer focus:border-coral transition-colors min-w-[150px]"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-navy/50 px-1">Filter by Author</span>
                  <select
                    value={selectedAuthor}
                    onChange={(e) => setSelectedAuthor(e.target.value)}
                    className="rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy outline-none cursor-pointer focus:border-coral transition-colors min-w-[150px]"
                  >
                    {authors.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Filter Results & Reset bar */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-navy/10 pt-4">
              <div className="flex items-center gap-2 text-sm text-navy/70">
                <SlidersHorizontal className="h-4 w-4 text-navy/40" />
                <span>
                  Showing <strong>{filteredInsights.length}</strong> of <strong>{insights.length}</strong> articles
                </span>
              </div>
              {isFiltered && (
                <button
                  onClick={clearFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-coral hover:opacity-80 transition-opacity"
                >
                  Reset Filters <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          {/* Grid */}
          {filteredInsights.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredInsights.map((i, idx) => (
                  <motion.div
                    key={i.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    <Link
                      to={`/insights/${i.slug}`}
                      className="group flex h-full flex-col justify-between rounded-2xl border border-navy/10 bg-white p-7 transition-all hover:border-coral hover:shadow-xl"
                    >
                      <div>
                        <span className="eyebrow text-coral">{i.category}</span>
                        <h2 className="display mt-3 text-2xl text-navy md:text-[1.65rem] leading-tight group-hover:text-coral transition-colors">
                          {i.title}
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-navy/70">{i.excerpt}</p>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-navy/10 pt-4 text-xs uppercase tracking-wider text-navy/70">
                        <span>{i.author} · {i.date}</span>
                        <ArrowRight className="h-4 w-4 text-coral transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy/20 py-20 text-center">
              <div className="text-navy/40 text-lg">No articles match your search criteria.</div>
              <button
                onClick={clearFilters}
                className="mt-4 rounded-full bg-navy px-6 py-2.5 text-sm font-semibold text-clay hover:bg-coral transition-colors"
              >
                Clear Search & Filters
              </button>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
};

export default Insights;
