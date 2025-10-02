import React, {useState} from 'react';
import {useDispatch} from 'react-redux';
import {TextField, Button, Box, Typography, Card, CardContent} from '@mui/material';
import {addPost} from './addPostSlice';
import type {AppDispatch} from '../../app/store';

const AddPostForm: React.FC = () => {
    const [title, setTitle] = useState('');
    const [body, setBody] = useState('');
    const dispatch: AppDispatch = useDispatch();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (title.trim() && body.trim()) {
            dispatch(addPost({title, body}));
            setTitle('');
            setBody('');
            alert('Пост успешно добавлен!');
        } else {
            alert('Заголовок и текст поста не могут быть пустыми.');
        }
    };

    return (
        <Box sx={{maxWidth: 600, margin: '0 auto', padding: 2}}>
            <Typography variant="h4" component="h1" gutterBottom>
                Добавить новый пост
            </Typography>
            <Card>
                <CardContent>
                    <form onSubmit={handleSubmit}>
                        <TextField label="Заголовок поста" variant="outlined" fullWidth margin="normal" value={title} onChange={(e) => setTitle(e.target.value)} required/>
                        <TextField label="Текст поста" variant="outlined" fullWidth margin="normal" multiline rows={4} value={body} onChange={(e) => setBody(e.target.value)} required/>
                        <Button type="submit" variant="contained" color="primary" sx={{mt: 2}}>
                            Добавить пост
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </Box>
    );
};

export default AddPostForm;