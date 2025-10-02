import {configureStore} from '@reduxjs/toolkit';
import postsReducer from '../feature/posts/postsSlice';
import favoriteReducer from '../feature/favorites/favorite';
import addPostReducer from '../feature/posts/addPostSlice';

export const store = configureStore({
    reducer: {
        posts: postsReducer,
        favorite: favoriteReducer,
        addedPosts: addPostReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;