import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import type {PayloadAction} from '@reduxjs/toolkit';

interface Post {
    userId: number;
    id: number;
    title: string;
    body: string;
}

interface PostsState {
    posts: Post[];
    status: 'start' | 'loading' | 'success' | 'failed';
    error: string | null;
    currentPage: number;
    postsPerPage: number;
    totalPosts: number;
    searchTerm: string;
    sortBy: 'id' | 'title' | 'body';
    sortOrder: 'asc' | 'desc';
}

const initialState: PostsState = {
    posts: [],
    status: 'start',
    error: null,
    currentPage: 1,
    postsPerPage: 10,
    totalPosts: 0,
    searchTerm: '',
    sortBy: 'id',
    sortOrder: 'asc',
};

export const fetchPosts = createAsyncThunk('posts/fetchPost', async ({page = 1, limit = initialState.postsPerPage, searchTerm = initialState.searchTerm, sortBy = initialState.sortBy, sortOrder = initialState.sortOrder,}: {page?: number; limit?: number; searchTerm?: string; sortBy?: 'id' | 'title' | 'body'; sortOrder?: 'asc' | 'desc';}) => {
    let url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${limit}`;
    if (searchTerm) {
        url += `&q=${searchTerm}`;
    }
    if (sortBy) {
        url += `&_sort=${sortBy}&_order=${sortOrder}`;
    }
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error('Ошибка запроса API');
    }
    const data: Post[] = await response.json();
    const totalPosts = response.headers.get('X-Total-Count');
    return {data, totalPosts: totalPosts ? parseInt(totalPosts) : 0};
});

const postsSlice = createSlice({
    name: 'posts',
    initialState,
    reducers: {
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
            state.status = 'start';
        },
        setSearchTerm: (state, action: PayloadAction<string>) => {
            state.searchTerm = action.payload;
            state.currentPage = 1;
            state.status = 'start';
        },
        setSortBy: (state, action: PayloadAction<'id' | 'title' | 'body'>) => {
            state.sortBy = action.payload;
            state.currentPage = 1;
            state.status = 'start';
        },
        setSortOrder: (state, action: PayloadAction<'asc' | 'desc'>) => {
            state.sortOrder = action.payload;
            state.currentPage = 1;
            state.status = 'start';
        },
    },
    extraReducers: builder => {
        builder
            .addCase(fetchPosts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchPosts.fulfilled, (state, action: PayloadAction<{data: Post[], totalPosts: number}>) => {
                state.status = 'success';
                state.posts = action.payload.data;
                state.totalPosts = action.payload.totalPosts;
            })
            .addCase(fetchPosts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message || 'Что-то пошло не так при загрузке постов';
            });
    },
});

export const {setCurrentPage, setSearchTerm, setSortBy, setSortOrder} = postsSlice.actions;
export default postsSlice.reducer;