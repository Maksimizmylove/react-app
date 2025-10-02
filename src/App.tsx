import React from 'react';
import List from './feature/posts/List';
import FavoritePosts from './feature/favorites/FavoritePosts';
import AddPostForm from './feature/posts/addPostForm';
import {AppBar, Toolbar, Typography, Container, Button, Box} from '@mui/material';
import {Link, Routes, Route} from 'react-router-dom';

function App() {
    return (
        <React.Fragment>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{flexGrow: 1}}>
                        Приложение по импорту новостей
                    </Typography>
                    <Box sx={{ml: 2}}>
                        <Button color="inherit" component={Link} to="/">
                            Все посты
                        </Button>
                        <Button color="inherit" component={Link} to="/favorites">
                            Избранные
                        </Button>
                        <Button color="inherit" component={Link} to="/add-post">
                            Добавить пост
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>
            <Container>
                <Routes>
                    <Route path="/" element={<List />} />
                    <Route path="/favorites" element={<FavoritePosts />} />
                    <Route path="/add-post" element={<AddPostForm />} />
                </Routes>
            </Container>
        </React.Fragment>
    );
}

export default App;