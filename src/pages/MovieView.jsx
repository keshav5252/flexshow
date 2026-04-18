import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader";
import { motion } from "framer-motion";
import { FaStar, FaGlobe, FaArrowLeft, FaClock, FaMoneyBillWave } from "react-icons/fa";

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: import.meta.env.VITE_AUTHORIZATION,
  },
};

const formatCurrency = (num) =>
  num > 0 ? `$${num.toLocaleString()}` : "N/A";

const formatRuntime = (mins) => {
  if (!mins) return "N/A";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${m}m`;
};

const StatCard = ({ icon, label, value }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col gap-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-4 text-white"
  >
    <span className="text-white/60 text-sm flex items-center gap-1.5">
      {icon}
      {label}
    </span>
    <span className="font-bold text-lg">{value}</span>
  </motion.div>
);

const MovieView = () => {
  const params = useParams();
  const [movieData, setMovieData] = useState({});
  const [credits, setCredits] = useState({ cast: [], crew: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetch(`https://api.themoviedb.org/3/movie/${params.id}?language=en-US`, API_OPTIONS).then((r) => r.json()),
      fetch(`https://api.themoviedb.org/3/movie/${params.id}/credits?language=en-US`, API_OPTIONS).then((r) => r.json()),
    ])
      .then(([movie, credits]) => {
        setMovieData(movie);
        setCredits(credits);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <section className="w-screen h-[calc(100vh-80px)] flex items-center justify-center dark:bg-blackout">
        <Loader />
      </section>
    );
  }

  const director = credits.crew?.find((p) => p.job === "Director");
  const topCast = credits.cast?.slice(0, 8);
  const scorePercent = Math.round((movieData.vote_average / 10) * 100);

  return (
    <section className="w-screen min-h-[calc(100vh-80px)] dark:bg-blackout overflow-y-auto">
      {/* Hero Backdrop */}
      <div className="relative w-full h-[60vh] min-h-85 max-h-130 overflow-hidden">
        <motion.img
          src={`https://image.tmdb.org/t/p/original/${movieData.backdrop_path}`}
          alt="Backdrop"
          className="w-full h-full object-cover object-top"
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-r from-black/60 to-transparent" />

        {/* Back button */}
        <Link to="/">
          <motion.div
            className="absolute top-5 left-5 flex items-center gap-2 text-white bg-black/40 backdrop-blur-sm border border-white/20 px-3 py-2 rounded-full text-sm cursor-pointer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <FaArrowLeft size={12} /> Back
          </motion.div>
        </Link>

        {/* Hero text */}
        <div className="absolute bottom-6 left-6 right-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            {movieData.adult && (
              <span className="inline-block bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded mb-2">
                18+
              </span>
            )}
            <h1 className="text-white font-black text-4xl max-sm:text-2xl leading-tight drop-shadow-lg">
              {movieData.original_title}
            </h1>
            {movieData.tagline && (
              <p className="text-white/70 italic mt-1 text-sm">"{movieData.tagline}"</p>
            )}
            {/* Genres inline */}
            <div className="flex flex-wrap gap-2 mt-3">
              {movieData.genres?.map((g) => (
                <span
                  key={g.id}
                  className="bg-white/15 backdrop-blur-sm text-white border border-white/25 text-xs px-3 py-1 rounded-full"
                >
                  {g.name}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-300 mx-auto px-5 py-8 dark:text-white">
        <div className="grid grid-cols-[280px_1fr] gap-10 max-lg:grid-cols-1">
          {/* Left: Poster + Quick Stats */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="flex flex-col gap-4"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movieData.poster_path}`}
              alt={movieData.title}
              className="w-full rounded-2xl shadow-2xl border border-white/10 max-lg:max-w-60"
            />

            {/* Score ring */}
            <div className="dark:bg-blackout-2 bg-white border border-[#2e2d2d] rounded-2xl p-4 flex items-center gap-4">
              <div className="relative w-16 h-16 shrink-0">
                <svg className="w-16 h-16 -rotate-90" viewBox="0 0 56 56">
                  <circle cx="28" cy="28" r="24" fill="none" stroke="#2e2d2d" strokeWidth="5" />
                  <circle
                    cx="28"
                    cy="28"
                    r="24"
                    fill="none"
                    stroke={scorePercent >= 70 ? "#22c55e" : scorePercent >= 50 ? "#f59e0b" : "#ef4444"}
                    strokeWidth="5"
                    strokeDasharray={`${(scorePercent / 100) * 150.8} 150.8`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-bold text-sm">
                  {scorePercent}%
                </span>
              </div>
              <div>
                <p className="text-sm opacity-60">User Score</p>
                <p className="font-bold text-xl flex items-center gap-1">
                  {movieData.vote_average?.toFixed(1)} <FaStar className="text-yellow-400 text-base" />
                </p>
                <p className="text-xs opacity-50">{movieData.vote_count?.toLocaleString()} votes</p>
              </div>
            </div>

            {/* Quick info */}
            <div className="dark:bg-blackout-2 bg-white border border-[#2e2d2d] rounded-2xl p-4 flex flex-col gap-3 text-sm">
              {[
                { label: "Status", value: movieData.status },
                { label: "Release Date", value: movieData.release_date },
                { label: "Runtime", value: formatRuntime(movieData.runtime) },
                { label: "Budget", value: formatCurrency(movieData.budget) },
                { label: "Revenue", value: formatCurrency(movieData.revenue) },
                { label: "Original Language", value: movieData.original_language?.toUpperCase() },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-2 border-b border-[#2e2d2d] pb-2 last:border-0 last:pb-0">
                  <span className="opacity-50 shrink-0">{label}</span>
                  <span className="font-medium text-right">{value || "N/A"}</span>
                </div>
              ))}
            </div>

            {/* Homepage */}
            {movieData.homepage && (
              <motion.a
                href={movieData.homepage}
                target="_blank"
                rel="noreferrer"
                className="design-btn flex items-center justify-center gap-2"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FaGlobe /> Official Website
              </motion.a>
            )}
          </motion.div>

          {/* Right: Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="flex flex-col gap-8"
          >
            {/* Overview */}
            <div>
              <h2 className="text-xl font-bold mb-3 border-l-4 border-blue-500 pl-3">Overview</h2>
              <p className="opacity-75 leading-relaxed">{movieData.overview || "No overview available."}</p>
            </div>

            {/* Director */}
            {director && (
              <div>
                <h2 className="text-xl font-bold mb-3 border-l-4 border-purple-500 pl-3">Director</h2>
                <div className="flex items-center gap-3">
                  {director.profile_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w185${director.profile_path}`}
                      alt={director.name}
                      className="w-14 h-14 rounded-full object-cover border border-[#2e2d2d]"
                    />
                  ) : (
                    <div className="w-14 h-14 rounded-full bg-blackout-2 border border-[#2e2d2d] flex items-center justify-center text-xl font-bold">
                      {director.name[0]}
                    </div>
                  )}
                  <span className="font-semibold text-lg">{director.name}</span>
                </div>
              </div>
            )}

            {/* Cast */}
            {topCast.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-3 border-l-4 border-teal-500 pl-3">Top Cast</h2>
                <div className="grid grid-cols-4 gap-3 max-sm:grid-cols-3">
                  {topCast.map((person) => (
                    <motion.div
                      key={person.id}
                      className="flex flex-col items-center text-center gap-1"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.2 }}
                    >
                      {person.profile_path ? (
                        <img
                          src={`https://image.tmdb.org/t/p/w185${person.profile_path}`}
                          alt={person.name}
                          className="w-16 h-16 rounded-full object-cover border-2 border-[#2e2d2d]"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-blackout-2 border-2 border-[#2e2d2d] flex items-center justify-center text-xl font-bold">
                          {person.name[0]}
                        </div>
                      )}
                      <p className="text-xs font-semibold leading-tight">{person.name}</p>
                      <p className="text-xs opacity-50 leading-tight line-clamp-1">{person.character}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Languages */}
            {movieData.spoken_languages?.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-3 border-l-4 border-amber-500 pl-3">Spoken Languages</h2>
                <div className="flex flex-wrap gap-2">
                  {movieData.spoken_languages.map((lang) => (
                    <span key={lang.iso_639_1} className="tagger">
                      {lang.english_name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Production Companies */}
            {movieData.production_companies?.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-3 border-l-4 border-pink-500 pl-3">Production Companies</h2>
                <div className="flex flex-wrap gap-4 items-center">
                  {movieData.production_companies.map((company) => (
                    <div key={company.id} className="flex flex-col items-center gap-1 text-center max-w-25">
                      {company.logo_path ? (
                        <div className="bg-white rounded-lg p-2 w-20 h-12 flex items-center justify-center">
                          <img
                            src={`https://image.tmdb.org/t/p/w185${company.logo_path}`}
                            alt={company.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div className="bg-blackout-2 border border-[#2e2d2d] rounded-lg w-20 h-12 flex items-center justify-center text-xs text-center px-1 opacity-60">
                          {company.name}
                        </div>
                      )}
                      <span className="text-xs opacity-50 line-clamp-2">{company.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Production Countries */}
            {movieData.production_countries?.length > 0 && (
              <div>
                <h2 className="text-xl font-bold mb-3 border-l-4 border-green-500 pl-3">Production Countries</h2>
                <div className="flex flex-wrap gap-2">
                  {movieData.production_countries.map((c) => (
                    <span key={c.iso_3166_1} className="tagger">
                      {c.name}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default MovieView;