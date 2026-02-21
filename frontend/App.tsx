import { useEffect, useState } from "react";
import "./index.css";

interface Icon {
  name: string;
  filename: string;
  url: string;
}

export function App() {
  const [icons, setIcons] = useState<Icon[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedIcon, setCopiedIcon] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/icons")
      .then((res) => res.json())
      .then((data) => {
        setIcons(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Failed to load icons:", error);
        setLoading(false);
      });
  }, []);

  const filteredIcons = icons.filter((icon) =>
    icon.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const copyToClipboard = (iconUrl: string) => {
    const fullUrl = `${window.location.origin}${iconUrl}`;
    navigator.clipboard.writeText(fullUrl);
    setCopiedIcon(iconUrl);
    setTimeout(() => setCopiedIcon(null), 2000);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-3 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
          <div className="text-lg text-gray-300">Loading icons...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-350 mx-auto px-4 sm:px-6 py-8 sm:py-12 relative z-10">
      <div className="text-center mb-10 sm:mb-12">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-2 sm:mb-3 leading-tight text-white tracking-tight">
          devicons
        </h1>
        <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto px-4">
          Browse and copy icon URLs. Inspired by{" "}
          <a
            href="https://devicons.railway.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:text-blue-300 transition-colors underline decoration-blue-400/40 decoration-2 underline-offset-2 hover:decoration-blue-300"
          >
            devicon by Railway
          </a>
          . All icons were collected from the Railway devicons repository.
        </p>
      </div>

      <div className="w-full">
        <div className="mb-6 sm:mb-8 flex flex-col items-center">
          <div className="w-full max-w-xl">
            <input
              type="text"
              placeholder="Search icons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700/80 rounded-full px-6 py-3 sm:py-3.5 text-gray-100 shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 placeholder-gray-500 transition-all backdrop-blur-sm"
            />
          </div>
          <p className="mt-2.5 text-xs sm:text-sm text-gray-500 font-medium">
            {filteredIcons.length}{" "}
            {filteredIcons.length === 1 ? "icon" : "icons"}
            {searchQuery && " found"}
          </p>
        </div>

        <div className="columns-2 sm:columns-3 md:columns-4 lg:columns-5 xl:columns-6 gap-3 sm:gap-4">
          {filteredIcons.map((icon) => (
            <div
              key={icon.filename}
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-5 sm:p-6 mb-3 sm:mb-4 break-inside-avoid cursor-pointer shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 border border-gray-700/60 hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1 hover:bg-gray-800/70"
              onClick={() => copyToClipboard(icon.url)}
              title={`Click to copy full URL`}
            >
              <div className="aspect-square flex items-center justify-center mb-3 bg-linear-to-br from-gray-700/40 to-gray-800/40 rounded-xl p-3 sm:p-4 group-hover:from-gray-700/50 group-hover:to-gray-800/50 transition-all">
                <img
                  src={icon.url}
                  alt={icon.name}
                  className="max-w-full max-h-full object-contain drop-shadow-lg group-hover:drop-shadow-2xl transition-all"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div className="text-xs sm:text-sm text-center text-gray-300 font-medium truncate px-1 group-hover:text-white transition-colors">
                {icon.name}
              </div>
              <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-1.5">
                  <svg
                    className="w-4 h-4 text-gray-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>
              {copiedIcon === icon.url && (
                <div className="absolute inset-0 bg-blue-500/95 backdrop-blur-sm rounded-2xl flex items-center justify-center animate-in fade-in duration-200">
                  <div className="flex items-center gap-2 text-white font-semibold">
                    <svg
                      className="w-5 h-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    Copied!
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredIcons.length === 0 && (
          <div className="text-center py-16 sm:py-20">
            <div className="flex flex-col items-center gap-4">
              <div className="bg-gray-800/50 rounded-full p-6">
                <svg
                  className="w-12 h-12 sm:w-16 sm:h-16 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div className="text-gray-400">
                No icons found matching{" "}
                <span className="font-semibold text-gray-300">
                  "{searchQuery}"
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
