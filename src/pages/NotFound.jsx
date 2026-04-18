import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white dark:bg-blackout px-4">
            <div className="text-center max-w-xl">

                {/* 404 Text */}
                <h1 className="text-7xl md:text-9xl font-extrabold text-gray-800 dark:text-transparent dark:bg-clip-text dark:bg-linear-to-b dark:from-red-500 dark:to-blackout">
                    404
                </h1>

                <h2 className="mt-4 text-2xl md:text-3xl font-semibold text-gray-700 dark:text-gray-300">
                    Page Not Found 😕
                </h2>

                <p className="mt-2 text-gray-500 dark:text-gray-400">
                    The page you are looking for does not exists. Don't worry you can go home.
                </p>

                <Link
                    to="/"
                    className="inline-block mt-6 px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md transition duration-300"
                >
                 Go Home
                </Link>

                {/* Optional decoration */}
                <div className="mt-10 text-sm text-gray-400 dark:text-gray-500">
                    Lost? Don't worry, happens to the best of us 😄
                </div>
            </div>
        </div>
    );
}

export default NotFound;