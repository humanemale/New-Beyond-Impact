import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "@/components/Layout";
import PageHero from "@/components/PageHero";
import { portfolio } from "@/content/site";
import { Search, X } from "lucide-react";

const Portfolio = () => {
  const [filter, setFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const funds = useMemo(
    () => ["All", ...Array.from(new Set(portfolio.companies.flatMap((c) => c.funds)))],
    []
  );

  const filtered = useMemo(() => {
    return portfolio.companies.filter((c) => {
      // Filter by fund
      const matchesFund = filter === "All" || c.funds.includes(filter);

      // Filter by search query
      let matchesSearch = true;
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        matchesSearch =
          c.name.toLowerCase().includes(q) ||
          c.region.toLowerCase().includes(q) ||
          c.sector.toLowerCase().includes(q) ||
          c.desc.toLowerCase().includes(q);
      }

      return matchesFund && matchesSearch;
    });
  }, [filter, searchQuery]);

  return (
    <Layout
      navVariant="dark"
      title="Portfolio"
      description="A working directory of the transition economy - alternative protein investments, next-gen biomaterials, and climate biosolutions portfolio companies."
      keywords="alternative protein investments, climate tech portfolio, food-tech fund companies, bioeconomy, biosolutions, vegan venture capital"
    >
      <PageHero
        eyebrow={portfolio.hero.eyebrow}
        title={<>A working <span className="script text-coral">directory</span> of the transition economy.</>}
        sub={portfolio.hero.sub}
      />

      <section className="bg-clay py-12 md:py-20">
        <div className="container-x">
          {/* Search bar */}
          <div className="mb-8 max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy/40" />
              <input
                type="text"
                placeholder="Search companies by name, sector, region, or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-2xl border border-navy/15 bg-white py-3.5 pl-12 pr-10 text-sm text-navy outline-none placeholder:text-navy/40 focus:border-coral focus:ring-1 focus:ring-coral transition-all shadow-soft"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-navy/40 hover:text-navy transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap items-center gap-2">
            {funds.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-5 py-2 text-sm transition-all cursor-pointer ${
                  filter === f
                    ? "border-navy bg-navy text-clay"
                    : "border-navy/20 text-navy hover:border-navy/40"
                }`}
              >
                {f}
              </button>
            ))}
            <div className="ml-auto text-sm text-navy/70">
              {filtered.length} {filtered.length === 1 ? "company" : "companies"}
            </div>
          </div>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filtered.map((c, i) => (
                  <motion.article
                    key={c.name}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.4 }}
                    className="group relative overflow-hidden bg-card p-7 shadow-soft hover:shadow-elevated transition-all border border-transparent hover:border-coral"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="display text-2xl text-navy">{c.name}</h3>
                      <span className="rounded-full bg-green/10 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-green">
                        {c.region}
                      </span>
                    </div>
                    <div className="mt-2 text-xs uppercase tracking-wider text-coral">
                      {c.sector} · {c.funds.join(" & ")}
                    </div>
                    <p className="mt-5 text-sm leading-relaxed text-navy/70">{c.desc}</p>
                  </motion.article>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-navy/20 py-20 text-center">
              <div className="text-navy/40 text-lg">No companies match your search criteria.</div>
              <button
                onClick={() => {
                  setFilter("All");
                  setSearchQuery("");
                }}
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

export default Portfolio;
