import React from 'react';
import {Card, CardContent, Typography, Button, Box} from '@mui/material';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import DeleteIcon from '@mui/icons-material/Delete';
import {useDispatch, useSelector} from 'react-redux';
import type {RootState, AppDispatch} from '../../app/store';
import {addFavorite, removeFavorite} from '../favorites/favorite';
import {removeAddedPost} from './addPostSlice';

interface ItemProps {
    userId: number;
    id: number;
    title: string;
    body: string;
    isAddedPost?: boolean;
}

const Item: React.FC<ItemProps> = ({userId, id, title, body, isAddedPost}) => {
    const dispatch: AppDispatch = useDispatch();
    const favorite = useSelector((state: RootState) => state.favorite.favorite);
    const isFavorite = favorite.some(fav => fav.id === id);
    const handleToggleFavorite = () => {
        const post = {userId, id, title, body};
        if (isFavorite) {
            dispatch(removeFavorite(id));
        } else {
            dispatch(addFavorite(post));
        }
    };
    const handleDeletePost = () => {
        if (window.confirm('Вы уверены, что хотите удалить этот пост?')) {
            dispatch(removeAddedPost(id));
            dispatch(removeFavorite(id));
        }
    };
    return (
        <Card sx={{marginBottom: 2}}>
            <CardContent>
                <Typography variant="h6" component="h3">
                    {id}. {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {body}
                </Typography>
                <Box display="flex" justifyContent="flex-end" gap={1}>
                    {isAddedPost && (
                        <Button variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={handleDeletePost}>
                            Удалить
                        </Button>
                    )}
                    <Button variant={isFavorite ? 'contained' : 'outlined'} color="secondary" startIcon={isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />} onClick={handleToggleFavorite}>
                        {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
                    </Button>
                </Box>
            </CardContent>
        </Card>
    );
};

export default Item;