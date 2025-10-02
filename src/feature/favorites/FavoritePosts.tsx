import React from 'react';
import {useDispatch, useSelector} from 'react-redux';
import type {AppDispatch, RootState} from '../../app/store';
import { setCurrentFavoritesPage, setFavoriteSearchTerm, setFavoriteSortBy, setFavoriteSortOrder,} from './favorite';
import Item from '../posts/Item';
import {Box, Typography, Pagination, Stack, TextField, MenuItem, Select, InputLabel, FormControl} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';

const FavoritePosts: React.FC = () => {
    const dispatch: AppDispatch = useDispatch();

    const allFavorites = useSelector((state: RootState) => state.favorite.favorite);
    const currentFavoritesPage = useSelector((state: RootState) => state.favorite.currentFavoritesPage);
    const favoritesPerPage = useSelector((state: RootState) => state.favorite.favoritesPerPage);
    const favoriteSearchTerm = useSelector((state: RootState) => state.favorite.favoriteSearchTerm);
    const favoriteSortBy = useSelector((state: RootState) => state.favorite.favoriteSortBy);
    const favoriteSortOrder = useSelector((state: RootState) => state.favorite.favoriteSortOrder);

    const filteredFavorites = allFavorites.filter(post =>
        post.title.toLowerCase().includes(favoriteSearchTerm.toLowerCase()) ||
        post.body.toLowerCase().includes(favoriteSearchTerm.toLowerCase())
    );

    const sortedFavorites = [...filteredFavorites].sort((a, b) => {
        let compareValue = 0;
        if (favoriteSortBy === 'id') {
            compareValue = a.id - b.id;
        } else if (favoriteSortBy === 'title') {
            compareValue = a.title.localeCompare(b.title);
        } else if (favoriteSortBy === 'body') {
            compareValue = a.body.localeCompare(b.body);
        }

        return favoriteSortOrder === 'asc' ? compareValue : -compareValue;
    });

    const totalFilteredAndSortedFavorites = sortedFavorites.length;
    const totalFavoritesPages = Math.ceil(totalFilteredAndSortedFavorites / favoritesPerPage);

    const startIndex = (currentFavoritesPage - 1) * favoritesPerPage;
    const endIndex = startIndex + favoritesPerPage;
    const currentFavorites = sortedFavorites.slice(startIndex, endIndex);

    // Обработчики для UI
    const handlePageChange = (_event: React.ChangeEvent<unknown>, value: number) => {
        dispatch(setCurrentFavoritesPage(value));
    };

    const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch(setFavoriteSearchTerm(event.target.value));
    };

    const handleSortByChange = (event: SelectChangeEvent) => {
        const value = event.target.value as 'id' | 'title' | 'body';
        dispatch(setFavoriteSortBy(value));
    };

    const handleSortOrderChange = (event: SelectChangeEvent) => {
        const value = event.target.value as 'asc' | 'desc';
        dispatch(setFavoriteSortOrder(value));
    };

    return (
        <Box sx={{maxWidth: 800, margin: '0 auto', padding: 2}}>
            <Typography variant="h4" component="h1" gutterBottom>
                Избранные посты
            </Typography>

            <Box sx={{display: 'flex', gap: 2, mb: 4, flexWrap: 'wrap', alignItems: 'center'}}>
                <TextField label="Поиск по избранным" variant="outlined" value={favoriteSearchTerm} onChange={handleSearchChange} sx={{flexGrow: 1, minWidth: 200}}/>
                <FormControl sx={{minWidth: 120}}>
                    <InputLabel id="favorite-sort-by-label">Сортировать по</InputLabel>
                    <Select labelId="favorite-sort-by-label" id="favorite-sort-by-select" value={favoriteSortBy} label="Сортировать по" onChange={handleSortByChange}>
                        <MenuItem value="id">ID</MenuItem>
                        <MenuItem value="title">Заголовок</MenuItem>
                        <MenuItem value="body">Содержимое</MenuItem>
                    </Select>
                </FormControl>
                <FormControl sx={{minWidth: 120}}>
                    <InputLabel id="favorite-sort-order-label">Порядок</InputLabel>
                    <Select labelId="favorite-sort-order-label" id="favorite-sort-order-select" value={favoriteSortOrder} label="Порядок" onChange={handleSortOrderChange}>
                        <MenuItem value="asc">По возрастанию</MenuItem>
                        <MenuItem value="desc">По убыванию</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {totalFilteredAndSortedFavorites === 0 ? (
                <Typography variant="body1" sx={{mt: 4, textAlign: 'center'}}>
                    {favoriteSearchTerm ? 'По вашему запросу ничего не найдено среди избранных.' : 'У вас нет избранных постов.'}
                </Typography>
            ) : (
                <Box sx={{mt: 2}}>
                    {currentFavorites.map((post) => (
                        <Item key={post.id} userId={post.userId} id={post.id} title={post.title} body={post.body} isAddedPost={post.id > 100}/>
                    ))}
                    {totalFavoritesPages > 1 && (
                        <Stack spacing={2} sx={{mt: 4, display: 'flex', justifyContent: 'center'}}>
                            <Pagination sx={{mt: 4, display: 'flex', justifyContent: 'center'}} count={totalFavoritesPages} page={currentFavoritesPage} onChange={handlePageChange} color="primary" showFirstButton showLastButton/>
                        </Stack>
                    )}
                </Box>
            )}
        </Box>
    );
};

export default FavoritePosts;