import { MdLogin, MdOutlineClose, MdDarkMode, MdLightMode } from "react-icons/md";
import { FaSearch, FaBars, FaUserCircle, FaTimes } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBarOpen, setIsBarOpen] = useState(false);
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains("dark"));
  const [searchQuery, setSearchQuery] = useState("");
  const userData = localStorage.getItem("tmdb_session");
  const [isUser] = useState(userData);
  const searchRef = useRef(null);
  const navigate = useNavigate();

  const toggleDark = () => {
    document.documentElement.classList.toggle("dark");
    setIsDark((prev) => !prev);
  };

  const handleSearchOpen = () => {
    setIsSearchOpen((prev) => !prev);
    setIsBarOpen(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
      setSearchQuery("");
    }
  };

  useEffect(() => {
    if (isSearchOpen) searchRef.current?.focus();
  }, [isSearchOpen]);

  // Close mobile menu on route change / outside click
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setIsSearchOpen(false);
        setIsBarOpen(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "TV Shows", to: "/tv" },
  ];

  return (
    <header className="relative top-0 z-50 font-poppins select-none">
      {/* Main Nav */}
      <nav className="w-full bg-white dark:bg-blackout border-b border-zinc-200 dark:border-[#2e2d2d] px-5 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="text-2xl font-extrabold tracking-tight text-black dark:text-white z-10">
          flex<span className="text-red-600 dark:text-red-500">show</span>
        </Link>

        {/* Desktop nav links */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className="px-3 py-1.5 rounded-md text-sm font-medium text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/5 transition-colors duration-150"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {/* Search toggle */}
          <motion.button
            onClick={handleSearchOpen}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Search"
          >
            {isSearchOpen ? <FaTimes size={16} /> : <FaSearch size={16} />}
          </motion.button>

          {/* Dark mode toggle */}
          <motion.button
            onClick={toggleDark}
            whileTap={{ scale: 0.9 }}
            className="p-2.5 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <MdLightMode size={18} /> : <MdDarkMode size={18} />}
          </motion.button>

          {/* User / Login */}
          {isUser ? (
            <Link to="/dashboard">
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="p-2.5 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
              >
                <FaUserCircle size={20} />
              </motion.div>
            </Link>
          ) : (
            <Link to="/login">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden md:flex items-center gap-1.5 px-4 py-2 ml-1 rounded-full bg-red-600 hover:bg-red-500 text-white text-sm font-semibold transition-colors duration-150"
              >
                <MdLogin size={16} /> Login
              </motion.button>
            </Link>
          )}

          {/* Hamburger — mobile only */}
          <motion.button
            className="md:hidden p-2.5 rounded-full text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors"
            onClick={() => setIsBarOpen((p) => !p)}
            whileTap={{ scale: 0.9 }}
            aria-label="Menu"
          >
            {isBarOpen ? <MdOutlineClose size={22} /> : <FaBars size={18} />}
          </motion.button>
        </div>
      </nav>

      {/* Search Bar */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            key="search"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="absolute top-20 left-0 w-full bg-white dark:bg-blackout border-b border-zinc-200 dark:border-[#2e2d2d] shadow-xl z-40"
          >
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex items-center gap-3 px-5 py-3">
              <FaSearch className="text-zinc-400 shrink-0" size={15} />
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search movies, shows, people…"
                className="flex-1 bg-transparent outline-none text-black dark:text-white placeholder:text-zinc-400 text-base"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-full text-sm font-semibold transition-colors"
              >
                Search
              </motion.button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isBarOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-30 md:hidden"
              onClick={() => setIsBarOpen(false)}
            />
            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 h-full w-72 bg-white dark:bg-[#0f0f0f] border-l border-zinc-200 dark:border-[#2e2d2d] z-40 md:hidden flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 h-20 border-b border-zinc-200 dark:border-[#2e2d2d]">
                <span className="text-xl font-extrabold text-black dark:text-white">
                  flex<span className="text-red-600">show</span>
                </span>
                <button
                  onClick={() => setIsBarOpen(false)}
                  className="p-2 rounded-full hover:bg-zinc-100 dark:hover:bg-white/10 text-zinc-500 dark:text-zinc-400"
                >
                  <MdOutlineClose size={20} />
                </button>
              </div>

              {/* Nav items */}
              <nav className="flex-1 px-4 py-6 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setIsBarOpen(false)}
                      className="flex items-center px-4 py-3 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5 font-medium transition-colors"
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              {/* Bottom actions */}
              <div className="px-4 pb-6 flex flex-col gap-3 border-t border-zinc-200 dark:border-[#2e2d2d] pt-4">
                <button
                  onClick={toggleDark}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5 font-medium transition-colors"
                >
                  {isDark ? <MdLightMode size={18} /> : <MdDarkMode size={18} />}
                  {isDark ? "Light Mode" : "Dark Mode"}
                </button>

                {isUser ? (
                  <Link
                    to="/dashboard"
                    onClick={() => setIsBarOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-white/5 font-medium transition-colors"
                  >
                    <FaUserCircle size={18} /> My Account
                  </Link>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsBarOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors"
                  >
                    <MdLogin size={18} /> Login with TMDB
                  </Link>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;