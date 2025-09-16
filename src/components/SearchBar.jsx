import React, { useEffect, useRef, useState } from "react";
import { Search, X, MapPin } from "lucide-react";
import { SearchCitizes } from "../Services/WeatherAPI";

function SearchBar({ onSearch, onClear, onSearchLocation, loading }) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchRef = useRef();

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestion(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Fetch suggestions after typing
  useEffect(() => {
    const searchTimeout = setTimeout(async () => {
      if (query.length < 3) {
        setSuggestions([]);
        setShowSuggestion(false);
        setSearchLoading(false);
        return;
      }
      setSearchLoading(true);
      try {
        const results = await SearchCitizes(query);
        setSuggestions(results || []);
        setShowSuggestion(true);
        setError(null);
      } catch (err) {
        setError(err.message || "Failed to fetch cities");
        setSuggestions([]);
        setShowSuggestion(false);
      }
      setSearchLoading(false);
    }, 500);

    return () => clearTimeout(searchTimeout);
  }, [query]);

  const handleClear = () => {
    setQuery("");
    setSuggestions([]);
    setShowSuggestion(false);
    if (onClear) onClear();
  };

  const handleSelect = (city) => {
    setQuery(city.name);
    setShowSuggestion(false);
    // Pass full city object (name, lat, lon etc.)
    if (onSearch) onSearch(city);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <form
        className="relative"
        onSubmit={(e) => {
          e.preventDefault();
          if (query.trim()) onSearch({ name: query });
        }}
      >
        <div className="relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-white transition-all" />

          <input
            type="text"
            aria-label="Search city"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for any city worldwide..."
            className="w-full pl-12 pr-24 py-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl text-white placeholder-white/50 
             focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-white/40 transition-all duration-300 hover:bg-white/15"
            disabled={loading}
          />

          {query && (
            <button
              type="button"
              onClick={handleClear}
              className="absolute right-14 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all p-1 rounded-full hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onSearchLocation}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-all p-1 rounded-full hover:bg-white/10"
          >
            <MapPin className="w-5 h-5" />
          </button>
        </div>
      </form>

      {/* Suggestions dropdown */}
      {showSuggestion && (
        <div className="absolute top-full left-0 right-0 mt-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50">
          {searchLoading ? (
            <div className="p-6 text-center text-white/70">
              <div className="animate-spin rounded-full h-6 w-6 border-2 border-white/30 border-t-white mx-auto mb-2"></div>
              <p>Searching cities...</p>
            </div>
          ) : error ? (
            <div className="p-4 text-center text-red-300">{error}</div>
          ) : suggestions.length > 0 ? (
            suggestions.map((city, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(city)}
                className="w-full px-6 py-4 text-left hover:bg-white/10 transition-all duration-200 flex items-center justify-between group border-b border-white/10 last:border-b-0"
              >
                <div className="font-medium text-white group-hover:text-white/90">
                  {city.name}
                  {city.state && <span>, {city.state}</span>}
                </div>
                <div className="text-sm text-white/60">{city.country}</div>
                <Search className="w-4 h-4 text-white/40 group-hover:text-white/60 transition-all" />
              </button>
            ))
          ) : (
            <div className="p-4 text-center text-white/70">No cities found</div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchBar;
