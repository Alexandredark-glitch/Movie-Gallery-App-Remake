import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useMovieStore = create(
    persist(
        (set) => ({
            favorites: {},

            addFavorites: (movie) =>
                set((state) => ({ favorites: { ...state.favorites, [movie.id]: movie } })),

            
            removeFavorite: (movieId) =>
                set((state) => {
                    const newFavorites = { ...state.favorites };
                    delete newFavorites[movieId];
                    return { favorites: newFavorites };
                }),
        }),
        {
            name: "movie-storage",
        }
    )
);