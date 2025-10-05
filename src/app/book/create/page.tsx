"use client";
import React, { useState } from 'react';
import {
    Container, 
    Box, 
    Typography, 
    TextField, 
    Button, 
    Stack,
    Card, 
    CardContent, 
    Checkbox, 
    FormControlLabel,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import type { Book } from '@/types/book';

export default function CreateBookPage() {
    const router = useRouter();
    const [bookForm, setBookForm] = useState<Partial<Book>>({
        title: '',
        author: '',
        description: '',
        genre: '',
        year: 0,
        price: 0,
        available: true,
        imageUrl: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setBookForm(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : (type === 'number' ? Number(value) : value),
        }));
    };

    const handleSubmit = async () => {
        setIsSubmitting(true);
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please log in to create a book.");
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch("http://localhost:3000/api/books", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(bookForm),
            });

            if (response.status === 201) {
                alert("Book created successfully!");
                router.push("/");
            } else {
                const errorData = await response.json();
                alert(`Creation failed: ${errorData.message || response.statusText}`);
            }
        } catch (error) {
            alert("Network error. Could not create book.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
            <Card sx={{ p: 3, boxShadow: 6 }}>
                <CardContent>
                    <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight="bold">
                        Create New Book ✍️
                    </Typography>
                    
                    <Stack spacing={3}>
                        <TextField label="Title" name="title" value={bookForm.title} onChange={handleChange} fullWidth required />
                        <TextField label="Author" name="author" value={bookForm.author} onChange={handleChange} fullWidth required />
                        <TextField label="Image URL" name="imageUrl" value={bookForm.imageUrl} onChange={handleChange} fullWidth />
                        <TextField label="Description" name="description" value={bookForm.description} onChange={handleChange} fullWidth multiline rows={4} required />

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                            <TextField 
                                label="Genre" 
                                name="genre" 
                                value={bookForm.genre} 
                                onChange={handleChange} 
                                fullWidth 
                                required 
                            />
                            <TextField 
                                label="Year" 
                                name="year" 
                                type="number" 
                                value={bookForm.year === 0 ? '' : bookForm.year} 
                                onChange={handleChange} 
                                fullWidth 
                                required 
                            />
                        </Stack>
                        
                        <TextField 
                            label="Price ($)" 
                            name="price" 
                            type="number" 
                            value={bookForm.price === 0 ? '' : bookForm.price} 
                            onChange={handleChange} 
                            fullWidth 
                            required 
                        />
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={bookForm.available}
                                    onChange={handleChange}
                                    name="available"
                                    color="primary"
                                />
                            }
                            label="Available in stock"
                        />
                    </Stack>
                </CardContent>
                <Box sx={{ p: 2, pt: 0 }}>
                    <Button 
                        onClick={handleSubmit} 
                        fullWidth 
                        variant="contained" 
                        size="large" 
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? 'Saving...' : 'Create Book'}
                    </Button>
                </Box>
            </Card>
        </Container>
    );
}