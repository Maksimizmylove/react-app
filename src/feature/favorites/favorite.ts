import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface FavoritePost {
    userId: number;
    id: number;
    title: string;
    body: string;
}

interface FavoriteState {
    favorite: FavoritePost[];
    currentFavoritesPage: number;
    favoritesPerPage: number;
    favoriteSearchTerm: string;
    favoriteSortBy: 'id' | 'title' | 'body';
    favoriteSortOrder: 'asc' | 'desc';
}

const saveFavoriteToLocalStorage = (favorite: FavoritePost[]): void => {
    try {
        const serializedFavorite = JSON.stringify(favorite);
        localStorage.setItem('favoritePost', serializedFavorite);
    } catch (error) {
        console.error("Ошибка сохранения поста в localStorage", error);
    }
};

const loadFavoriteFromLocalStorage = (): FavoritePost[] => {
    try {
        const serializedFavorite = localStorage.getItem('favoritePost');
        if (serializedFavorite === null) {
            return [];
        }
        return JSON.parse(serializedFavorite);
    } catch (error) {
        console.error("Ошибка загрузки избранных постов из localStorage", error);
        return [];
    }
};

const initialState: FavoriteState = {
    favorite: loadFavoriteFromLocalStorage(),
    currentFavoritesPage: 1,
    favoritesPerPage: 10,
    favoriteSearchTerm: '',
    favoriteSortBy: 'id',
    favoriteSortOrder: 'asc',
};

const favoriteSlice = createSlice({
    name: 'favorite',
    initialState,
    reducers: {
        addFavorite: (state, action: PayloadAction<FavoritePost>) => {
            if (!state.favorite.some(fav => fav.id === action.payload.id)) {
                state.favorite.push(action.payload);
                saveFavoriteToLocalStorage(state.favorite);
            }
        },
        removeFavorite: (state, action: PayloadAction<number>) => {
            state.favorite = state.favorite.filter(fav => fav.id !== action.payload);
            saveFavoriteToLocalStorage(state.favorite);
            const totalPages = Math.ceil(state.favorite.length / state.favoritesPerPage);
            if (state.currentFavoritesPage > totalPages && totalPages > 0) {
                state.currentFavoritesPage = totalPages;
            } else if (totalPages === 0) {
                state.currentFavoritesPage = 1;
            }
        },
        setCurrentFavoritesPage: (state, action: PayloadAction<number>) => {
            state.currentFavoritesPage = action.payload;
        },
        setFavoriteSearchTerm: (state, action: PayloadAction<string>) => {
            state.favoriteSearchTerm = action.payload;
            state.currentFavoritesPage = 1;
        },
        setFavoriteSortBy: (state, action: PayloadAction<'id' | 'title' | 'body'>) => {
            state.favoriteSortBy = action.payload;
            state.currentFavoritesPage = 1;
        },
        setFavoriteSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
            state.favoriteSortOrder = action.payload;
            state.currentFavoritesPage = 1;
        },
    },
});

export const {addFavorite, removeFavorite, setCurrentFavoritesPage, setFavoriteSearchTerm, setFavoriteSortBy, setFavoriteSortOrder,} = favoriteSlice.actions;
export default favoriteSlice.reducer;