"use client";

import { FormEvent, useEffect, useState } from "react";

type PokemonListItem = {
  name: string;
  url: string;
};

type PokemonDetails = {
  sprites?: {
    other?: {
      "official-artwork"?: {
        front_default?: string | null;
      };
    };
  };
};

export default function Home() {
  const [pokemonName, setPokemonName] = useState("");
  const [pokemonImage, setPokemonImage] = useState("");
  const [guess, setGuess] = useState("");
  const [isCorrect, setIsCorrect] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const loadRandomPokemon = async () => {
    setIsLoading(true);
    setIsCorrect(false);
    setGuess("");
    setMessage("");

    try {
      const listResponse = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=151"
      );
      const listData = await listResponse.json();
      const results: PokemonListItem[] = listData.results;
      const randomPokemon =
        results[Math.floor(Math.random() * results.length)];

      const pokemonResponse = await fetch(randomPokemon.url);
      const pokemonData: PokemonDetails = await pokemonResponse.json();
      const artwork =
        pokemonData.sprites?.other?.["official-artwork"]?.front_default ?? "";

      setPokemonName(randomPokemon.name);
      setPokemonImage(artwork);
    } catch {
      setMessage("Could not load Pokemon. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void loadRandomPokemon();
  }, []);

  const handleGuess = (event: FormEvent) => {
    event.preventDefault();

    if (!guess.trim()) {
      setMessage("Enter a guess first.");
      return;
    }

    if (guess.trim().toLowerCase() === pokemonName.toLowerCase()) {
      setIsCorrect(true);
      setMessage("Correct!");
      return;
    }

    setMessage("Try again!");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 p-6 text-zinc-900">
      <div className="w-full max-w-md rounded-3xl border-4 border-red-900 bg-red-600 p-6 shadow-2xl shadow-red-900/30">
        <div className="mb-5 flex items-center justify-between">
          <div className="h-14 w-14 rounded-full border-4 border-white bg-blue-400 shadow-inner shadow-blue-700/50" />
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 rounded-full bg-yellow-300 shadow-sm shadow-yellow-700/50" />
            <div className="h-4 w-4 rounded-full bg-blue-300 shadow-sm shadow-blue-800/50" />
            <div className="h-4 w-4 rounded-full bg-yellow-300 shadow-sm shadow-yellow-700/50" />
          </div>
        </div>

        <h1
          className="text-center text-3xl font-black tracking-widest"
          style={{
            color: "#FFDE00",
            textShadow:
              "3px 3px 0 #3B4CCA, -3px -3px 0 #3B4CCA, 3px -3px 0 #3B4CCA, -3px 3px 0 #3B4CCA, 0 4px 0 #3B4CCA, 0 -4px 0 #3B4CCA, 4px 0 0 #3B4CCA, -4px 0 0 #3B4CCA",
            fontWeight: 900,
          }}
        >
          Who&apos;s that Pokemon?
        </h1>

        <div className="mt-6 rounded-2xl border-4 border-zinc-700 bg-green-200 p-4 shadow-inner shadow-zinc-700/40">
          <div className="flex min-h-[280px] items-center justify-center rounded-xl border-2 border-green-400 bg-green-100">
          {isLoading ? (
            <p className="font-semibold text-green-900">Loading...</p>
          ) : pokemonImage ? (
            <img
              src={pokemonImage}
              alt="Pokemon silhouette"
              className={`h-64 w-64 object-contain transition ${
                isCorrect ? "" : "brightness-0"
              }`}
            />
          ) : (
            <p className="font-semibold text-green-900">Image unavailable.</p>
          )}
          </div>
        </div>

        <form onSubmit={handleGuess} className="mt-4 flex gap-2">
          <input
            type="text"
            value={guess}
            onChange={(event) => setGuess(event.target.value)}
            placeholder="Enter Pokemon name"
            className="flex-1 rounded-md border border-zinc-300 bg-white px-3 py-2 text-zinc-900 placeholder:text-zinc-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none"
            disabled={isLoading || isCorrect}
          />
          <button
            type="submit"
            className="rounded-md bg-blue-500 px-4 py-2 font-semibold text-white shadow-sm transition hover:bg-blue-400 disabled:cursor-not-allowed disabled:bg-blue-300"
            disabled={isLoading || isCorrect}
          >
            Guess
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center font-semibold text-white" aria-live="polite">
            {message}
          </p>
        )}

        {isCorrect && (
          <button
            type="button"
            onClick={() => void loadRandomPokemon()}
            className="mt-4 w-full rounded-md bg-emerald-600 px-4 py-2 font-semibold text-white"
          >
            Next
          </button>
        )}
      </div>
    </main>
  );
}
