import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MdLogin, MdCheckCircle, MdError } from "react-icons/md";
import { FaFilm, FaExternalLinkAlt, FaArrowLeft } from "react-icons/fa";

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: import.meta.env.VITE_AUTHORIZATION,
  },
};

const STEPS = {
  IDLE: "idle",
  PENDING_APPROVAL: "pending_approval",
  CONFIRMING: "confirming",
  SUCCESS: "success",
};

const Login = () => {
  const [step, setStep] = useState(STEPS.IDLE);
  const [requestToken, setRequestToken] = useState(null);
  const [sessionId, setSessionId] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("tmdb_session");
    if (stored) {
      setSessionId(stored);
      setStep(STEPS.SUCCESS);
    }
  }, []);

  const getRequestToken = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(
        "https://api.themoviedb.org/3/authentication/token/new",
        API_OPTIONS
      );
      if (!res.ok) throw new Error("Could not get request token from TMDB.");
      const data = await res.json();
      setRequestToken(data.request_token);
      setStep(STEPS.PENDING_APPROVAL);
      window.open(
        `https://www.themoviedb.org/authenticate/${data.request_token}?redirect_to=${window.location.origin}/login`,
        "_blank"
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const confirmSession = async () => {
    try {
      setLoading(true);
      setError(null);
      setStep(STEPS.CONFIRMING);
      const res = await fetch(
        "https://api.themoviedb.org/3/authentication/session/new",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            ...API_OPTIONS.headers,
          },
          body: JSON.stringify({ request_token: requestToken }),
        }
      );
      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.status_message || "Approval not confirmed. Please approve on TMDB first.");
      }
      const data = await res.json();
      localStorage.setItem("tmdb_session", data.session_id);
      setSessionId(data.session_id);
      setStep(STEPS.SUCCESS);
    } catch (err) {
      setError(err.message);
      setStep(STEPS.PENDING_APPROVAL);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("tmdb_session");
    setSessionId(null);
    setRequestToken(null);
    setStep(STEPS.IDLE);
    setError(null);
  };

  return (
    <section className="w-screen min-h-[calc(100vh-80px)] dark:bg-blackout flex items-center justify-center p-5 relative overflow-hidden">
      {/* Background decorative blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-white dark:bg-blackout-2 border border-zinc-200 dark:border-[#2e2d2d] rounded-2xl overflow-hidden shadow-2xl">
          {/* Card header */}
          <div className="bg-linear-to-br from-red-700 to-red-900 px-8 pt-10 pb-8 text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 w-40 h-40 opacity-10">
              <FaFilm size={160} />
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl font-extrabold tracking-tight">
                  flex<span className="text-red-300">show</span>
                </span>
              </div>
              <h1 className="text-2xl font-bold leading-snug">
                Sign in to your account
              </h1>
              <p className="text-red-200 text-sm mt-1">
                Powered by The Movie Database (TMDB)
              </p>
            </div>
          </div>

          {/* Card body */}
          <div className="px-8 py-8">
            <AnimatePresence mode="wait">
              {/* IDLE: prompt to start */}
              {step === STEPS.IDLE && (
                <motion.div
                  key="idle"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex flex-col gap-5"
                >
                  <div className="text-center">
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                      flexshow uses TMDB for authentication. Clicking below will
                      open TMDB in a new tab where you can approve access.
                    </p>
                  </div>

                  {/* Steps guide */}
                  <div className="flex flex-col gap-3">
                    {[
                      "Click 'Login with TMDB' below",
                      "Approve access on the TMDB page",
                      "Return here and click I've Approved",
                    ].map((text, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="shrink-0 w-6 h-6 rounded-full bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs font-bold flex items-center justify-center">
                          {i + 1}
                        </span>
                        <p className="text-sm text-zinc-600 dark:text-zinc-400 pt-0.5">{text}</p>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    onClick={getRequestToken}
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white font-semibold transition-colors"
                  >
                    {loading ? (
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <MdLogin size={18} /> Login with TMDB
                      </>
                    )}
                  </motion.button>
                </motion.div>
              )}

              {/* PENDING_APPROVAL: waiting for user to approve on TMDB */}
              {step === STEPS.PENDING_APPROVAL && (
                <motion.div
                  key="pending"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="flex flex-col gap-5"
                >
                  <div className="flex flex-col items-center text-center gap-3 py-3">
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                      className="w-14 h-14 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center"
                    >
                      <FaExternalLinkAlt className="text-amber-500" size={22} />
                    </motion.div>
                    <h2 className="font-bold text-lg text-black dark:text-white">
                      Approve on TMDB
                    </h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      A new tab has opened. Please log in to TMDB and approve
                      the request, then come back here.
                    </p>
                  </div>

                  <motion.button
                    onClick={confirmSession}
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-semibold transition-colors"
                  >
                    {loading ? (
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                        className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                      />
                    ) : (
                      "I've Approved — Continue"
                    )}
                  </motion.button>

                  <button
                    onClick={() => {
                      window.open(
                        `https://www.themoviedb.org/authenticate/${requestToken}?redirect_to=${window.location.origin}/login`,
                        "_blank"
                      );
                    }}
                    className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-red-500 text-center transition-colors underline underline-offset-2"
                  >
                    Didn't see the TMDB page? Open it again
                  </button>

                  <button
                    onClick={() => { setStep(STEPS.IDLE); setError(null); }}
                    className="flex items-center justify-center gap-1 text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                  >
                    <FaArrowLeft size={10} /> Start over
                  </button>
                </motion.div>
              )}

              {/* CONFIRMING: spinner while creating session */}
              {step === STEPS.CONFIRMING && (
                <motion.div
                  key="confirming"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4 py-8"
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-10 h-10 border-4 border-red-200 border-t-red-600 rounded-full"
                  />
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">Creating your session…</p>
                </motion.div>
              )}

              {/* SUCCESS */}
              {step === STEPS.SUCCESS && (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-5 py-3 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.1 }}
                    className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"
                  >
                    <MdCheckCircle className="text-green-500" size={40} />
                  </motion.div>
                  <div>
                    <h2 className="font-bold text-xl text-black dark:text-white">You're logged in!</h2>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
                      Welcome back. Your TMDB session is active.
                    </p>
                  </div>
                  <div className="w-full flex flex-col gap-2">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/dashboard"
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold transition-colors"
                      >
                        Go to Dashboard
                      </Link>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Link
                        to="/"
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-zinc-200 dark:border-[#2e2d2d] text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-white/5 font-medium transition-colors"
                      >
                        Browse Movies
                      </Link>
                    </motion.div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="text-xs text-zinc-400 hover:text-red-500 transition-colors underline underline-offset-2"
                  >
                    Sign out
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Error */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-start gap-2 mt-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm"
                >
                  <MdError size={18} className="shrink-0 mt-0.5" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-zinc-400 mt-5">
          This product uses the TMDB API but is not endorsed or certified by TMDB.
        </p>
      </motion.div>
    </section>
  );
};

export default Login;