import React, {useEffect}  from 'react';
import {useSelector, useDispatch} from 'react-redux';
import type {RootState, AppDispatch} from '../../app/store';
import {fetchPosts, setCurrentPage,  setSearchTerm, setSortBy, setSortOrder,} from './postsSlice';
import Item from './Item';
import {Box, CircularProgress, Typography, Pagination, Stack, TextField, MenuItem, Select, InputLabel, FormControl,} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';

const List: React.FC = () => {
    const postsFromApi = useSelector((state: RootState) => state.posts.posts);
    const addedPosts = useSelector((state: RootState) => state.addedPosts.addedPosts);
    const allPosts = [...postsFromApi, ...addedPosts];
    //const posts = useSelector((state: RootState) => state.posts.posts);
    const postStatus = useSelector((state: RootState) => state.posts.status);
    const error = useSelector((state: RootState) => state.posts.error);
    const currentPage = useSelector((state: RootState) => state.posts.currentPage);
    const postsPerPage = useSelector((state: RootState) => state.posts.postsPerPage);
    //const totalPosts = useSelector((state: RootState) => state.posts.totalPosts);
    const searchTerm = useSelector((state: RootState) => state.posts.searchTerm);
    const sortBy = useSelector((state: RootState) => state.posts.sortBy);
    const sortOrder = useSelector((state: RootState) => state.posts.sortOrder);

    const dispatch: AppDispatch = useDispatch();

    const filteredPosts = allPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedPosts = [...filteredPosts].sort((a, b) => {
        let compareValue = 0;
        if (sortBy === 'id') {
            compareValue = a.id - b.id;
        } else if (sortBy === 'title') {
            compareValue = a.title.localeCompare(b.title);
        } else if (sortBy === 'body') {
            compareValue = a.body.localeCompare(b.body);
        }
        return sortOrder === 'asc' ? compareValue : -compareValue;
    });
    const totalFilteredAndSortedPosts = sortedPosts.length;
    const totalPages = Math.ceil(totalFilteredAndSortedPosts / postsPerPage);

    useEffect(() => {
        if (postStatus === 'start') {
            dispatch(fetchPosts({page: 1, limit: 100, searchTerm, sortBy, sortOrder}));
        }
    }, [postStatus, currentPage, postsPerPage, searchTerm, sortBy, sortOrder, dispatch]);

    const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
        dispatch(setCurrentPage(value));
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setSearchTerm(event.target.value));
        dispatch(setCurrentPage(1));
    };

    const handleSortByChange = (event: SelectChangeEvent) => {
        const value = event.target.value as 'id' | 'title' | 'body';
        dispatch(setSortBy(value));
        dispatch(setCurrentPage(1));
    };

    const handleSortOrderChange = (event: SelectChangeEvent) => {
        const value = event.target.value as 'asc' | 'desc';
        dispatch(setSortOrder(value));
        dispatch(setCurrentPage(1));
    };

    const startIndex = (currentPage - 1) * postsPerPage;
    const endIndex = startIndex + postsPerPage;
    const currentPosts = sortedPosts.slice(startIndex, endIndex);

    let content;

    if (postStatus === 'loading' && postsFromApi.length === 0) {
        content = (
            <Box sx={{display: 'flex', justifyContent: 'center', mt: 4}}>
                <CircularProgress />
            </Box>
        );
    } else if (postStatus === 'success' || (postStatus === 'loading' && postsFromApi.length > 0) || postStatus === 'start') {
        if (totalFilteredAndSortedPosts === 0) {
            content = (
                <Typography variant="body1" sx={{mt: 4, textAlign: 'center'}}>
                    {searchTerm ? 'По вашему запросу ничего не найдено.' : 'Список постов пуст.'}
                </Typography>
            );
        } else {
            content = (
                <Box sx={{mt: 2}}>
                    {currentPosts.map((post) => (
                        <Item key={post.id} userId={post.userId} id={post.id} title={post.title} body={post.body} isAddedPost={post.id > 100} />
                    ))}
                    {totalPages > 1 && (
                        <Stack spacing={2} sx={{mt: 4, display: 'flex', justifyContent: 'center'}}>
                            <Pagination sx={{mt: 4, display: 'flex', justifyContent: 'center'}} count={totalPages} page={currentPage} onChange={handlePageChange} color="primary" showFirstButton showLastButton/>
                        </Stack>
                    )}
                </Box>
            );
        }
    } else if (postStatus === 'failed') {
        content = (
            <Typography color="error" sx={{mt: 4, textAlign: 'center'}}>
                {error}
            </Typography>
        );
    }

    return (
        <Box sx={{maxWidth: 800, margin: '0 auto', padding: 2}}>
            <Typography variant="h4" component="h1" gutterBottom>
                Список постов
            </Typography>

            <Box sx={{display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap', alignItems: 'center'}}>
                <TextField label="Поиск по постам" variant="outlined" value={searchTerm} onChange={handleSearchChange} sx={{ flexGrow: 1, minWidth: 200 }}/>

                <FormControl sx={{minWidth: 120}}>
                    <InputLabel id="sort-by-label">Сортировать по</InputLabel>
                    <Select labelId="sort-by-label" id="sort-by-select" value={sortBy} label="Сортировать по" onChange={handleSortByChange}>
                        <MenuItem value="id">ID</MenuItem>
                        <MenuItem value="title">Заголовок</MenuItem>
                        <MenuItem value="body">Содержимое</MenuItem>
                    </Select>
                </FormControl>

                <FormControl sx={{minWidth: 120}}>
                    <InputLabel id="sort-order-label">Порядок</InputLabel>
                    <Select labelId="sort-order-label" id="sort-order-select" value={sortOrder} label="Порядок" onChange={handleSortOrderChange}>
                        <MenuItem value="asc">По возрастанию</MenuItem>
                        <MenuItem value="desc">По убыванию</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {content}
        </Box>
    );
};

export default List;