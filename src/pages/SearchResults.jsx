import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaSearch, FaFilter, FaTimes } from "react-icons/fa";
import { MdMovie, MdTv, MdPerson } from "react-icons/md";
import Loader from "../components/Loader";

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: import.meta.env.VITE_AUTHORIZATION,
  },
};

const FILTERS = [
  { id: "multi", label: "All", icon: <FaSearch size={13} /> },
  { id: "movie", label: "Movies", icon: <MdMovie size={15} /> },
  { id: "tv", label: "TV Shows", icon: <MdTv size={15} /> },
  { id: "person", label: "People", icon: <MdPerson size={15} /> },
];

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.35, ease: "easeOut" },
  }),
};

const getTitle = (item) => item.title || item.name || "Untitled";
const getDate = (item) => item.release_date || item.first_air_date || null;
const getPoster = (item) => {
  const path = item.poster_path || item.profile_path;
  return path ? `https://image.tmdb.org/t/p/w342${path}` : null;
};

const SearchResults = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeFilter, setActiveFilter] = useState("multi");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [error, setError] = useState(null);

  const fetchResults = async (q, filter, pageNum, append = false) => {
    if (!q.trim()) return;
    if (append) setLoadingMore(true);
    else setLoading(true);
    setError(null);

    try {
      const endpoint =
        filter === "multi"
          ? `https://api.themoviedb.org/3/search/multi?query=${encodeURIComponent(q)}&page=${pageNum}&include_adult=false`
          : `https://api.themoviedb.org/3/search/${filter}?query=${encodeURIComponent(q)}&page=${pageNum}&include_adult=false`;

      const res = await fetch(endpoint, API_OPTIONS);
      if (!res.ok) throw new Error("Search failed. Please try again.");
      const data = await res.json();

      // Filter out results with no useful poster/image
      const cleaned = data.results.filter(
        (r) => r.poster_path || r.profile_path || r.backdrop_path
      );

      setResults((prev) => (append ? [...prev, ...cleaned] : cleaned));
      setTotalPages(data.total_pages);
      setTotalResults(data.total_results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  // Fetch when query or filter changes
  useEffect(() => {
    if (query) {
      setPage(1);
      setResults([]);
      fetchResults(query, activeFilter, 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, activeFilter]);

  const handleFilterChange = (filterId) => {
    if (filterId === activeFilter) return;
    setActiveFilter(filterId);
  };

  const handleLoadMore = () => {
    const next = page + 1;
    setPage(next);
    fetchResults(query, activeFilter, next, true);
  };

  const getMediaType = (item) => {
    if (activeFilter !== "multi") return activeFilter;
    return item.media_type;
  };

  const getLinkPath = (item) => {
    const type = getMediaType(item);
    if (type === "movie") return `/movie/${item.id}`;
    if (type === "tv") return `/tv/${item.id}`;
    if (type === "person") return `/person/${item.id}`;
    return "#";
  };

  const getMediaBadge = (item) => {
    const type = getMediaType(item);
    const map = {
      movie: { label: "Movie", color: "bg-blue-600/80" },
      tv: { label: "TV", color: "bg-purple-600/80" },
      person: { label: "Person", color: "bg-amber-600/80" },
    };
    return map[type] || null;
  };

  return (
    <section className="w-screen min-h-[calc(100vh-80px)] dark:bg-blackout overflow-x-hidden">
      <div className="max-w-350 mx-auto px-5 py-8">
        {/* Header row */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 text-zinc-400 text-sm mb-1">
            <FaSearch size={12} />
            <span>Search results for</span>
          </div>
          <h1 className="text-3xl font-extrabold text-black dark:text-white truncate max-w-2xl">
            "{query}"
          </h1>
          {!loading && totalResults > 0 && (
            <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">
              {totalResults.toLocaleString()} results found
            </p>
          )}
        </motion.div>

        {/* Filter pills */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.35 }}
          className="flex items-center gap-2 mb-8 flex-wrap"
        >
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => handleFilterChange(f.id)}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200
                ${
                  activeFilter === f.id
                    ? "bg-red-600 border-red-600 text-white shadow-sm"
                    : "bg-transparent border-zinc-300 dark:border-[#2e2d2d] text-zinc-600 dark:text-zinc-400 hover:border-red-500 hover:text-red-500"
                }`}
            >
              {f.icon}
              {f.label}
            </button>
          ))}
        </motion.div>

        {/* States */}
        {loading && (
          <div className="flex justify-center py-20">
            <Loader />
          </div>
        )}

        {error && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center gap-3 py-20 text-center"
          >
            <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center">
              <FaTimes className="text-red-500" size={22} />
            </div>
            <p className="text-zinc-600 dark:text-zinc-400">{error}</p>
          </motion.div>
        )}

        {!loading && !error && results.length === 0 && query && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 py-20 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
              <FaSearch className="text-zinc-400" size={24} />
            </div>
            <h2 className="text-xl font-bold text-black dark:text-white">No results found</h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm max-w-sm">
              We couldn't find anything for "{query}". Try a different spelling or a
              more general search term.
            </p>
          </motion.div>
        )}

        {/* Results grid */}
        {!loading && results.length > 0 && (
          <motion.div
            className="grid grid-cols-5 gap-4 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-2"
            initial="hidden"
            animate="visible"
          >
            <AnimatePresence>
              {results.map((item, i) => {
                const poster = getPoster(item);
                const badge = getMediaBadge(item);
                const link = getLinkPath(item);
                const isPerson = getMediaType(item) === "person";

                return (
                  <motion.div
                    key={`${item.id}-${item.media_type || activeFilter}`}
                    custom={i % 20}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="group"
                  >
                    <Link to={link} className="block h-full">
                      <div className="bg-white dark:bg-blackout-2 border border-zinc-200 dark:border-[#2e2d2d] rounded-xl overflow-hidden hover:border-red-500 dark:hover:border-red-600 transition-all duration-200 hover:shadow-lg hover:shadow-red-900/10 flex flex-col h-full">
                        {/* Poster */}
                        <div className={`relative overflow-hidden bg-zinc-100 dark:bg-zinc-800 ${isPerson ? "aspect-square" : "aspect-2/3"}`}>
                          {poster ? (
                            <motion.img
                              src={poster}
                              alt={getTitle(item)}
                              className="w-full h-full object-cover"
                              whileHover={{ scale: 1.06 }}
                              transition={{ duration: 0.35 }}
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-zinc-400">
                              {isPerson ? (
                                <MdPerson size={48} />
                              ) : (
                                <MdMovie size={48} />
                              )}
                            </div>
                          )}

                          {/* Media type badge */}
                          {badge && (
                            <span className={`absolute top-2 left-2 ${badge.color} text-white text-[10px] font-bold px-2 py-0.5 rounded-full backdrop-blur-sm`}>
                              {badge.label}
                            </span>
                          )}

                          {/* Rating badge (movies/tv only) */}
                          {!isPerson && item.vote_average > 0 && (
                            <span className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                              <FaStar className="text-yellow-400" size={9} />
                              {item.vote_average.toFixed(1)}
                            </span>
                          )}
                        </div>

                        {/* Info */}
                        <div className="p-3 flex flex-col gap-1 flex-1">
                          <h3 className="font-semibold text-sm text-black dark:text-white line-clamp-2 leading-snug">
                            {getTitle(item)}
                          </h3>
                          {getDate(item) && (
                            <p className="text-xs text-zinc-400">
                              {getDate(item).slice(0, 4)}
                            </p>
                          )}
                          {isPerson && item.known_for_department && (
                            <p className="text-xs text-zinc-400">
                              {item.known_for_department}
                            </p>
                          )}
                          {!isPerson && item.overview && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-0.5 leading-relaxed">
                              {item.overview}
                            </p>
                          )}
                          {isPerson && item.known_for?.length > 0 && (
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-0.5">
                              Known for: {item.known_for.map(getTitle).join(", ")}
                            </p>
                          )}
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Load more */}
        {!loading && results.length > 0 && page < totalPages && (
          <div className="flex justify-center mt-10">
            <motion.button
              onClick={!loadingMore ? handleLoadMore : undefined}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-blackout-2 dark:bg-blackout-2 text-white border border-[#2e2d2d] font-medium transition-colors hover:border-red-500"
            >
              {loadingMore ? (
                <>
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                    className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  />
                  Loading…
                </>
              ) : (
                `Load more results`
              )}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

export default SearchResults;