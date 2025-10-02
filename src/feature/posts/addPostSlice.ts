import {createSlice} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

interface AddPostState {
    addedPosts: Post[];
    lastId: number;
}

const getInitialAddedPosts = (): Post[] => {
    try {
        const storedPosts = localStorage.getItem('addedPosts');
        return storedPosts ? JSON.parse(storedPosts) : [];
    } catch (error) {
        console.error("Ошибка при добавлении поста в localstorage", error);
        return [];
    }
};

const getInitialLastId = (posts: Post[]): number => {
    if (posts.length === 0) {
        return 101;
    }
    return Math.max(...posts.map(post => post.id)) + 1;
};

const initialAddedPosts = getInitialAddedPosts();

const initialState: AddPostState = {
    addedPosts: initialAddedPosts,
    lastId: getInitialLastId(initialAddedPosts),
};

const addPostSlice = createSlice({
    name: 'addedPosts',
    initialState,
    reducers: {
        addPost: (state, action: PayloadAction<{ title: string; body: string }>) => {
            const newPost: Post = {
                userId: 1,
                id: state.lastId,
                title: action.payload.title,
                body: action.payload.body,
            };
            state.addedPosts.push(newPost);
            state.lastId++;
            localStorage.setItem('addedPosts', JSON.stringify(state.addedPosts));
        },
        removeAddedPost: (state, action: PayloadAction<number>) => {
            state.addedPosts = state.addedPosts.filter(post => post.id !== action.payload);
            localStorage.setItem('addedPosts', JSON.stringify(state.addedPosts));
        }
    },
});

export const {addPost, removeAddedPost} = addPostSlice.actions;
export default addPostSlice.reducer;