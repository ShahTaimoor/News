import React, { useState, useEffect } from "react";
import axios from "axios";

const NewsPulse = () => {
  const [articles, setArticles] = useState([]);
  const [category, setCategory] = useState("general");
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_NEWS_KEY;

  useEffect(() => {
    fetchNews();
  }, [category]);

  const fetchNews = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await axios.get("https://newsapi.org/v2/top-headlines", {
        params: {
          country: "us",
          category,
          apiKey: API_KEY,
        },
      });
      setArticles(res.data.articles);
    } catch (err) {
      console.error("Error fetching news:", err);
      setError("Failed to fetch news. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const filteredArticles = articles.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  const categories = [
    "general",
    "business",
    "technology",
    "sports",
    "entertainment",
    "health",
    "science",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500">
            NewsPulse
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Stay updated with the latest headlines from around the world
          </p>
        </header>

        {/* Controls */}
        <div className="mb-12">
          {/* Category Buttons */}
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`px-4 py-2 rounded-full transition-all duration-300 ${
                  category === cat
                    ? "bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold shadow-lg"
                    : "bg-white/10 hover:bg-white/20 backdrop-blur-sm"
                }`}
                onClick={() => setCategory(cat)}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="max-w-lg mx-auto relative">
            <input
              type="text"
              placeholder=" Search headlines..."
              className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 focus:outline-none focus:ring-2 focus:ring-yellow-400 pr-12"
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Status Messages */}
        {isLoading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-yellow-500"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-500/20 border border-red-500 rounded-xl p-4 max-w-2xl mx-auto text-center mb-8">
            {error}
            <button
              onClick={fetchNews}
              className="mt-2 px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600 transition ml-4"
            >
              Retry
            </button>
          </div>
        )}

        {/* News Grid */}
        {!isLoading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((article, index) => (
                <div
                  key={index}
                  className="group bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-white/10 hover:border-yellow-400/30"
                >
                  {article.urlToImage ? (
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={article.urlToImage}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/400x200?text=No+Image";
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                    </div>
                  ) : (
                    <div className="relative h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center">
                      <span className="text-gray-500">No image available</span>
                    </div>
                  )}
                  <div className="p-5">
                    <div className="flex items-center text-xs text-gray-400 mb-2">
                      {article.source?.name && (
                        <span className="bg-white/10 px-2 py-1 rounded mr-2">
                          {article.source.name}
                        </span>
                      )}
                      {article.publishedAt && (
                        <span>
                          {new Date(article.publishedAt).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <h2 className="text-xl font-bold mb-3 line-clamp-2">
                      {article.title}
                    </h2>
                    <p className="text-sm text-gray-300 mb-4 line-clamp-3">
                      {article.description || "No description available..."}
                    </p>
                    <a
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-yellow-400 hover:text-yellow-300 font-medium group-hover:underline"
                    >
                      Read more
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </a>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold mb-2">No articles found</h3>
                <p className="text-gray-400">
                  Try a different search term or category
                </p>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <footer className="mt-16 text-center text-gray-400 text-sm">
          <p>
            Powered by NewsAPI • Data updates every time you change category
          </p>
          <p className="mt-1">© {new Date().getFullYear()} NewsPulse</p>
        </footer>
      </div>
    </div>
  );
};

export default NewsPulse;