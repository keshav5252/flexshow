import { useState, useEffect } from "react";
import { FaStar, FaAngleDoubleDown } from "react-icons/fa";
import Loader from "../components/Loader";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";


const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: import.meta.env.VITE_AUTHORIZATION,
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.07,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

const Home = () => {
  const [movieData, setMovieData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [totalPages, setTotalPages] = useState(1);

  const fetchMovies = (pageNum, append = false) => {
    if (append) setLoadingMore(true);
    else setLoading(true);

    fetch(
      `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=${pageNum}&sort_by=popularity.desc`,
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((res) => {
        setMovieData((prev) => (append ? [...prev, ...res.results] : res.results));
        setTotalPages(res.total_pages);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        setLoading(false);
        setLoadingMore(false);
      });
  };

  useEffect(() => {
    fetchMovies(1);
  }, []);

  const handleLoadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    fetchMovies(nextPage, true);
  };

  if (loading) {
    return (
      <section className="w-screen h-[calc(100vh-80px)] flex items-center justify-center dark:bg-blackout">
        <Loader />
      </section>
    );
  }

  return (
    <section className="w-screen h-[calc(100vh-80px)] p-5 dark:bg-blackout overflow-x-hidden overflow-y-auto">
      <div className="max-w-375 m-auto">
        <motion.div
          className="grid grid-cols-4 gap-4 m-auto max-md:grid-cols-2 max-sm:grid-cols-1"
          initial="hidden"
          animate="visible"
        >
          <AnimatePresence>
            {movieData.map((movie, i) => (
              <motion.div
                key={movie.id}
                custom={i % 20}
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, scale: 0.95 }}
                className="border h-auto bg-whiteon dark:bg-blackout-2 p-2 rounded-md border-[#2e2d2d] dark:text-white flex flex-col"
              >
                <div className="overflow-hidden rounded-md">
                  <motion.img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    width={200}
                    height="auto"
                    className="rounded-md m-auto w-full object-cover"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
                <h1 className="font-bold text-2xl my-3">{movie.title}</h1>
                <p className="line-clamp-3 opacity-75 flex-1">{movie.overview}</p>
                <div className="data-spans">
                  <span className="tagger">{movie.release_date}</span>
                  <span className="tagger flex gap-1 items-center">
                    {movie.vote_average.toFixed(1)}
                    <FaStar />
                  </span>
                </div>
                <Link to={`/movie/${movie.id}`} className="design-btn w-full mt-2 block text-center">
                  View more
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {movieData.length > 0 && page < totalPages && (
          <motion.div
            className="px-4 py-2 bg-blackout-2 text-white border border-[#2e2d2d] rounded-full m-auto w-fit flex gap-2 items-center mt-5 cursor-pointer select-none"
            onClick={!loadingMore ? handleLoadMore : undefined}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {loadingMore ? (
              <span className="flex items-center gap-2">
                <motion.span
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                />
                Loading...
              </span>
            ) : (
              <>
                Load more <FaAngleDoubleDown />
              </>
            )}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Home;