import { useEffect, useState } from "react";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchRandomJoke = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://api.freeapi.app/api/v1/public/randomjokes/joke/random",
        { cache: "no-store" },
      );

      if (!response.ok) {
        throw new Error("Failed to fetch joke");
      }

      const result = await response.json();
      setJoke(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomJoke();
  }, []);

  if (loading && !joke) {
    return (
      <div className="h-screen flex items-center justify-center text-xl font-semibold">
        Loading joke...
      </div>
    );
  }

  if (error && !joke) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-600 text-lg">{error}</p>
        <button
          onClick={fetchRandomJoke}
          className="bg-black text-white px-5 py-3 rounded-lg"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-100 to-orange-200 p-6">
      {/* Title at the top of the page */}
      <h1 className="text-4xl font-bold text-center mb-10">
        😂 Random Joke Viewer
      </h1>

      {/* Centered Joke Card */}
      <div className="flex items-center justify-center">
        <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-8 text-center">
          <p className="text-2xl leading-relaxed text-gray-800">
            {joke?.content}
          </p>

          {joke?.author && (
            <p className="mt-4 text-gray-500">— {joke.author}</p>
          )}

          <button
            onClick={fetchRandomJoke}
            className="mt-8 bg-orange-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-orange-600 transition"
          >
            🎲 New Joke
          </button>

          {error && <p className="mt-4 text-red-600 text-sm">{error}</p>}
        </div>
      </div>
    </div>
  );
}

export default App;
