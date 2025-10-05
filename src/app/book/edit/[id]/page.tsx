"use client";
import React, { useState, useEffect } from 'react';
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
    CircularProgress,
} from '@mui/material';
import { useRouter, useParams } from 'next/navigation';
import type { Book } from '@/types/book';

export default function EditBookPage() {
    const router = useRouter();
    const { id } = useParams();
    const [bookForm, setBookForm] = useState<Partial<Book> | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchBook = async () => {
            if (!id) return;
            try {
                const response = await fetch(`http://localhost:3000/api/books/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setBookForm(data["book"]);
                } else {
                    alert("Failed to load book data.");
                    router.push('/');
                }
            } catch (error) {
                alert("Network error while loading book.");
                router.push('/');
            } finally {
                setIsLoading(false);
            }
        };
        fetchBook();
    }, [id, router]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setBookForm(prev => {
            if (!prev) return null;
            return {
                ...prev,
                [name]: type === 'checkbox' ? checked : (type === 'number' ? Number(value) : value),
            };
        });
    };

    const handleSubmit = async () => {
        if (!bookForm) return;
        setIsSubmitting(true);
        const token = localStorage.getItem('token');
        if (!token) {
            alert("Please log in to edit a book.");
            setIsSubmitting(false);
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/api/books/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify(bookForm),
            });

            if (response.ok) {
                alert("Book updated successfully!");
                router.push(`/book/${id}`);
            } else {
                const errorData = await response.json();
                alert(`Update failed: ${errorData.message || response.statusText}`);
            }
        } catch (error) {
            alert("Network error. Could not update book.");
        } finally {
            setIsSubmitting(false);
        }
    };

    if (isLoading || !bookForm) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>
            <Card sx={{ p: 3, boxShadow: 6 }}>
                <CardContent>
                    <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight="bold">
                        แก้ไขหนังสือ: {bookForm.title} 📝
                    </Typography>
                    <Stack spacing={3}>
                        <TextField label="Title" name="title" value={bookForm.title || ''} onChange={handleChange} fullWidth required />
                        <TextField label="Author" name="author" value={bookForm.author || ''} onChange={handleChange} fullWidth required />
                        <TextField label="Image URL" name="imageUrl" value={bookForm.imageUrl || ''} onChange={handleChange} fullWidth />
                        <TextField label="Description" name="description" value={bookForm.description || ''} onChange={handleChange} fullWidth multiline rows={4} required />

                        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                            <TextField 
                                label="Genre" 
                                name="genre" 
                                value={bookForm.genre || ''} 
                                onChange={handleChange} 
                                fullWidth 
                                required 
                            />
                            <TextField 
                                label="Year" 
                                name="year" 
                                type="number" 
                                value={bookForm.year ?? ''} 
                                onChange={handleChange} 
                                fullWidth 
                                required 
                            />
                        </Stack>

                        <TextField 
                            label="Price ($)" 
                            name="price" 
                            type="number" 
                            value={bookForm.price ?? ''} 
                            onChange={handleChange} 
                            fullWidth 
                            required 
                        />
                        <FormControlLabel
                            control={
                                <Checkbox
                                    checked={bookForm.available ?? false}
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
                        {isSubmitting ? 'Updating...' : 'Save Changes'}
                    </Button>
                </Box>
            </Card>
        </Container>
    );
}