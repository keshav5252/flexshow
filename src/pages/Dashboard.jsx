import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  MdLogout, MdStar, MdFavorite, MdBookmark,
  MdMovie, MdPerson, MdCalendarToday, MdLanguage,
  MdLocationOn,
} from "react-icons/md";
import { FaFilm, FaTv, FaHeart, FaList, FaStar, FaExternalLinkAlt } from "react-icons/fa";
import Loader from "../components/Loader";

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: import.meta.env.VITE_AUTHORIZATION,
  },
};

const BASE = "https://api.themoviedb.org/3";

const TABS = [
  { id: "overview", label: "Overview", icon: <MdPerson size={16} /> },
  { id: "favorites", label: "Favorites", icon: <FaHeart size={13} /> },
  { id: "watchlist", label: "Watchlist", icon: <MdBookmark size={16} /> },
  { id: "rated", label: "Rated", icon: <FaStar size={13} /> },
  { id: "lists", label: "Lists", icon: <FaList size={13} /> },
];

const StatCard = ({ icon, label, value, color }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className={`flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-blackout-2 border border-zinc-200 dark:border-[#2e2d2d]`}
  >
    <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-2xl font-extrabold text-black dark:text-white">{value ?? "—"}</p>
      <p className="text-xs text-zinc-500 dark:text-zinc-400">{label}</p>
    </div>
  </motion.div>
);

const MediaGrid = ({ items, type }) => {
  if (!items || items.length === 0)
    return (
      <div className="flex flex-col items-center py-14 gap-3 text-center">
        <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400">
          <FaFilm size={22} />
        </div>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">Nothing here yet.</p>
      </div>
    );

  return (
    <div className="grid grid-cols-5 gap-3 max-xl:grid-cols-4 max-lg:grid-cols-3 max-md:grid-cols-3 max-sm:grid-cols-2">
      {items.map((item, i) => {
        const title = item.title || item.name || "Untitled";
        const poster = item.poster_path
          ? `https://image.tmdb.org/t/p/w342${item.poster_path}`
          : null;
        const linkTo = item.title ? `/movie/${item.id}` : `/tv/${item.id}`;
        const rating = item.rating; // for rated tab

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link to={linkTo} className="block group">
              <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-[#2e2d2d] hover:border-red-500 dark:hover:border-red-600 transition-colors">
                <div className="relative aspect-2/3 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                  {poster ? (
                    <motion.img
                      src={poster}
                      alt={title}
                      className="w-full h-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-zinc-400">
                      <FaFilm size={32} />
                    </div>
                  )}
                  {rating && (
                    <span className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                      <FaStar className="text-yellow-400" size={9} />
                      {rating}/10
                    </span>
                  )}
                </div>
                <div className="p-2">
                  <p className="text-xs font-semibold text-black dark:text-white line-clamp-2 leading-snug">
                    {title}
                  </p>
                  {(item.release_date || item.first_air_date) && (
                    <p className="text-[10px] text-zinc-400 mt-0.5">
                      {(item.release_date || item.first_air_date)?.slice(0, 4)}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
};

const ListsTab = ({ lists }) => {
  if (!lists || lists.length === 0)
    return (
      <div className="flex flex-col items-center py-14 gap-3 text-center">
        <div className="w-14 h-14 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-zinc-400">
          <FaList size={22} />
        </div>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm">No lists created yet.</p>
      </div>
    );

  return (
    <div className="grid grid-cols-3 gap-4 max-md:grid-cols-2 max-sm:grid-cols-1">
      {lists.map((list, i) => (
        <motion.div
          key={list.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.06 }}
          className="p-4 rounded-2xl bg-white dark:bg-blackout-2 border border-zinc-200 dark:border-[#2e2d2d] hover:border-red-500 dark:hover:border-red-600 transition-colors"
        >
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="font-bold text-black dark:text-white text-sm">{list.name}</h3>
            <a
              href={`https://www.themoviedb.org/list/${list.id}`}
              target="_blank"
              rel="noreferrer"
              className="text-zinc-400 hover:text-red-500 transition-colors shrink-0"
            >
              <FaExternalLinkAlt size={11} />
            </a>
          </div>
          {list.description && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-3">
              {list.description}
            </p>
          )}
          <div className="flex items-center gap-2">
            <span className="text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-full">
              {list.item_count} items
            </span>
            <span className="text-xs text-zinc-400">{list.iso_639_1?.toUpperCase()}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const sessionId = localStorage.getItem("tmdb_session");

  const [accountData, setAccountData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");
  const [tabData, setTabData] = useState({});
  const [tabLoading, setTabLoading] = useState(false);

  // Auth guard
  useEffect(() => {
    if (!sessionId) {
      navigate("/login");
      return;
    }
    fetchAccount();
  }, []);

  const fetchAccount = async () => {
    try {
      const res = await fetch(
        `${BASE}/account?session_id=${sessionId}`,
        API_OPTIONS
      );
      if (!res.ok) throw new Error("Invalid session");
      const data = await res.json();
      setAccountData(data);
    } catch {
      localStorage.removeItem("tmdb_session");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const fetchTabData = async (tab, accountId) => {
    if (tabData[tab]) return; // cached
    setTabLoading(true);
    try {
      const endpoints = {
        favorites: [
          `${BASE}/account/${accountId}/favorite/movies?session_id=${sessionId}&sort_by=created_at.desc`,
          `${BASE}/account/${accountId}/favorite/tv?session_id=${sessionId}&sort_by=created_at.desc`,
        ],
        watchlist: [
          `${BASE}/account/${accountId}/watchlist/movies?session_id=${sessionId}&sort_by=created_at.desc`,
          `${BASE}/account/${accountId}/watchlist/tv?session_id=${sessionId}&sort_by=created_at.desc`,
        ],
        rated: [
          `${BASE}/account/${accountId}/rated/movies?session_id=${sessionId}&sort_by=created_at.desc`,
          `${BASE}/account/${accountId}/rated/tv?session_id=${sessionId}&sort_by=created_at.desc`,
        ],
        lists: [
          `${BASE}/account/${accountId}/lists?session_id=${sessionId}`,
        ],
      };

      if (!endpoints[tab]) return;

      const results = await Promise.all(
        endpoints[tab].map((url) => fetch(url, API_OPTIONS).then((r) => r.json()))
      );

      if (tab === "lists") {
        setTabData((prev) => ({ ...prev, [tab]: results[0].results || [] }));
      } else {
        const combined = [
          ...(results[0].results || []),
          ...(results[1]?.results || []),
        ];
        setTabData((prev) => ({ ...prev, [tab]: combined }));
      }
    } catch (err) {
      console.error(err);
    } finally {
      setTabLoading(false);
    }
  };

  useEffect(() => {
    if (accountData && activeTab !== "overview") {
      fetchTabData(activeTab, accountData.id);
    }
  }, [activeTab, accountData]);

  const handleLogout = () => {
    localStorage.removeItem("tmdb_session");
    navigate("/login");
  };

  if (loading) {
    return (
      <section className="w-screen h-[calc(100vh-80px)] flex items-center justify-center dark:bg-blackout">
        <Loader />
      </section>
    );
  }

  if (!accountData) return null;

  const avatarPath = accountData.avatar?.tmdb?.avatar_path;
  const gravatarHash = accountData.avatar?.gravatar?.hash;
  const avatarSrc = avatarPath
    ? `https://image.tmdb.org/t/p/w185${avatarPath}`
    : gravatarHash
    ? `https://www.gravatar.com/avatar/${gravatarHash}?s=185`
    : null;

  const initials = accountData.name
    ? accountData.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : accountData.username?.[0]?.toUpperCase() || "?";

  return (
    <section className="w-screen min-h-[calc(100vh-80px)] dark:bg-blackout overflow-x-hidden overflow-y-auto">
      {/* Hero banner */}
      <div className="relative w-full h-44 bg-linear-to-br from-red-900 via-red-800 to-zinc-900 overflow-hidden">
        <div className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #fff 1px, transparent 1px), radial-gradient(circle at 80% 20%, #fff 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
      </div>

      <div className="max-w-300 mx-auto px-5">
        {/* Profile row */}
        <div className="flex items-end justify-between gap-4 -mt-12 mb-8 flex-wrap">
          <div className="flex items-end gap-4">
            {/* Avatar */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 16 }}
              className="w-24 h-24 rounded-2xl border-4 border-white dark:border-blackout bg-linear-to-br from-red-500 to-red-800 flex items-center justify-center text-white font-extrabold text-2xl shadow-xl overflow-hidden shrink-0"
            >
              {avatarSrc ? (
                <img src={avatarSrc} alt={accountData.username} className="w-full h-full object-cover z-10" />
              ) : (
                initials
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="pb-1"
            >
              <h1 className="text-2xl font-extrabold text-black dark:text-white leading-tight">
                {accountData.name || accountData.username}
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm">@{accountData.username}</p>
              {accountData.include_adult && (
                <span className="inline-block mt-1 text-[10px] bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2 py-0.5 rounded-full font-semibold">
                  Adult Content On
                </span>
              )}
            </motion.div>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            onClick={handleLogout}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-[#2e2d2d] text-zinc-700 dark:text-zinc-300 hover:border-red-500 hover:text-red-500 dark:hover:border-red-600 dark:hover:text-red-400 text-sm font-medium transition-colors mb-1"
          >
            <MdLogout size={17} /> Sign Out
          </motion.button>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-4 gap-3 mb-8 max-md:grid-cols-2 max-sm:grid-cols-2">
          <StatCard
            icon={<MdLanguage size={20} className="text-blue-600" />}
            label="Language"
            value={accountData.iso_639_1?.toUpperCase()}
            color="bg-blue-50 dark:bg-blue-900/20"
          />
          <StatCard
            icon={<MdLocationOn size={20} className="text-green-600" />}
            label="Region"
            value={accountData.iso_3166_1}
            color="bg-green-50 dark:bg-green-900/20"
          />
          <StatCard
            icon={<MdFavorite size={20} className="text-red-500" />}
            label="Favorites"
            value={tabData.favorites?.length ?? "—"}
            color="bg-red-50 dark:bg-red-900/20"
          />
          <StatCard
            icon={<MdBookmark size={20} className="text-purple-500" />}
            label="Watchlist"
            value={tabData.watchlist?.length ?? "—"}
            color="bg-purple-50 dark:bg-purple-900/20"
          />
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 border-b border-zinc-200 dark:border-[#2e2d2d] mb-7 overflow-x-auto scrollbar-none">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors duration-150
                ${activeTab === tab.id
                  ? "border-red-600 text-red-600 dark:text-red-500"
                  : "border-transparent text-zinc-500 dark:text-zinc-400 hover:text-black dark:hover:text-white"
                }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="pb-12"
          >
            {/* Overview tab */}
            {activeTab === "overview" && (
              <div className="grid grid-cols-[1fr_320px] gap-6 max-lg:grid-cols-1">
                {/* Left: Account details */}
                <div className="flex flex-col gap-5">
                  <div className="bg-white dark:bg-blackout-2 border border-zinc-200 dark:border-[#2e2d2d] rounded-2xl p-6">
                    <h2 className="font-bold text-black dark:text-white mb-4 text-base">
                      Account Details
                    </h2>
                    <div className="flex flex-col gap-3">
                      {[
                        { icon: <MdPerson size={16} />, label: "Full Name", value: accountData.name || "—" },
                        { icon: <MdPerson size={16} />, label: "Username", value: `@${accountData.username}` },
                        { icon: <MdLanguage size={16} />, label: "Language", value: accountData.iso_639_1?.toUpperCase() },
                        { icon: <MdLocationOn size={16} />, label: "Country", value: accountData.iso_3166_1 },
                        { icon: <MdStar size={16} />, label: "Account ID", value: `#${accountData.id}` },
                      ].map(({ icon, label, value }) => (
                        <div key={label} className="flex items-center justify-between py-2.5 border-b border-zinc-100 dark:border-[#2e2d2d] last:border-0">
                          <span className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                            {icon} {label}
                          </span>
                          <span className="text-sm font-medium text-black dark:text-white">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* TMDB profile link */}
                  <a
                    href={`https://www.themoviedb.org/u/${accountData.username}`}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 py-3 rounded-xl border border-zinc-200 dark:border-[#2e2d2d] text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:border-red-500 hover:text-red-500 dark:hover:border-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <FaExternalLinkAlt size={12} /> View TMDB Profile
                  </a>
                </div>

                {/* Right: Quick access */}
                <div className="flex flex-col gap-4">
                  {[
                    { label: "Favorites", tab: "favorites", icon: <FaHeart className="text-red-500" size={16} />, desc: "Movies & shows you loved" },
                    { label: "Watchlist", tab: "watchlist", icon: <MdBookmark className="text-purple-500" size={18} />, desc: "Saved for later" },
                    { label: "Rated", tab: "rated", icon: <FaStar className="text-yellow-500" size={14} />, desc: "Your ratings & reviews" },
                    { label: "Lists", tab: "lists", icon: <FaList className="text-blue-500" size={14} />, desc: "Custom curated lists" },
                  ].map((item) => (
                    <motion.button
                      key={item.tab}
                      onClick={() => setActiveTab(item.tab)}
                      whileHover={{ x: 4 }}
                      transition={{ duration: 0.15 }}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-blackout-2 border border-zinc-200 dark:border-[#2e2d2d] hover:border-red-500 dark:hover:border-red-600 transition-colors text-left w-full"
                    >
                      <div className="w-9 h-9 rounded-xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-black dark:text-white">{item.label}</p>
                        <p className="text-xs text-zinc-400">{item.desc}</p>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            {/* Dynamic tabs */}
            {activeTab !== "overview" && (
              <>
                {tabLoading ? (
                  <div className="flex justify-center py-20">
                    <Loader />
                  </div>
                ) : activeTab === "lists" ? (
                  <ListsTab lists={tabData.lists} />
                ) : (
                  <MediaGrid items={tabData[activeTab]} />
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Dashboard;