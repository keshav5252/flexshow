import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Login from "./pages/Login"
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import MovieView from "./pages/MovieView";
import SearchResults from "./pages/SearchResults"; // Import the new page
import Tvshows from "./pages/Tvshows";
import NotFound from "./pages/NotFound";
import TvView from "./pages/TvView";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/movie/:id" element={<MovieView />} />
        <Route path="/tv/" element={<Tvshows />} />
        <Route path="/tv/:id" element={<TvView />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path='*' element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App