"use client";
import { Book } from "@/types/book";
import { 
  Box, 
  Typography, 
  Card, 
  CardContent, 
  Chip, 
  CircularProgress, 
  Alert, 
  Container,
  Button,
  CardMedia,
  Stack, // <-- เพิ่ม Stack
} from "@mui/material";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function BookDetailPage() {

    const { id } = useParams();
    const router = useRouter(); 
    const [book, setBook] = useState<Book | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        // ... (โค้ด fetchData เหมือนเดิม)
        const fetchData = async () => {
            setIsLoading(true);
            try {
                const response = await fetch(`http://localhost:3000/api/books/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    const _book: Book = data["book"];
                    setBook(_book);
                } else {
                    setError(`Book not found or an error occurred. Status: ${response.status}`);
                }
            } catch (e) {
                setError("Network error. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };
        if (id) {
            fetchData();
        }
    }, [id]);

    const handleDelete = async () => {
        // ... (โค้ด handleDelete เหมือนเดิม)
        if (!confirm(`Are you sure you want to delete "${book?.title}"?`)) return;

        const token = localStorage.getItem('token');
        if (!token) {
            alert("You must be logged in to delete a book.");
            return;
        }

        try {
            const response = await fetch(`http://localhost:3000/api/books/${id}`, {
                method: "DELETE",
                headers: {
                    "Authorization": `Bearer ${token}`
                },
            });

            if (response.status === 204) {
                alert("Book deleted successfully!");
                router.push("/");
            } else {
                const errorData = await response.json();
                alert(`Deletion failed: ${errorData.message || response.statusText}`);
            }
        } catch (error) {
            alert("Network error. Could not delete book.");
        }
    };

    if (isLoading) {
        return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
    }
    if (error) {
        return <Container sx={{ mt: 4 }}><Alert severity="error">{error}</Alert></Container>;
    }
    if (!book) {
        return <Container sx={{ mt: 4 }}><Typography variant="h5" align="center">Book details could not be loaded.</Typography></Container>;
    }


    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Stack spacing={4}>

                <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                    <CardMedia
                        component="img"
                        image={book.imageUrl || "/images/placeholder.jpg"}
                        alt={book.title}
                        sx={{ 
                            borderRadius: 2, 
                            boxShadow: 6,
                            width: '100%', 
                            maxWidth: 300, 
                            height: 'auto',
                            maxHeight: 500,
                            objectFit: 'cover'
                        }}
                    />
                </Box>
                
                <Card sx={{ p: 2, boxShadow: 6 }}>
                    <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                            <Typography variant="h3" component="h1" fontWeight="bold">
                                {book.title}
                            </Typography>
                            <Box sx={{ flexShrink: 0, ml: 2 }}>
                                <Button 
                                    variant="outlined" 
                                    color="primary" 
                                    sx={{ mr: 1 }} 
                                    onClick={() => router.push(`/book/edit/${book._id}`)}
                                >
                                    Edit
                                </Button>
                                <Button 
                                    variant="contained" 
                                    color="error" 
                                    onClick={handleDelete}
                                >
                                    Delete
                                </Button>
                            </Box>
                        </Box>

                        <Typography variant="h6" color="text.secondary" gutterBottom>
                            By {book.author}
                        </Typography>
                        
                        <Box sx={{ my: 2 }}>
                            <Chip label={book.genre} variant="filled" color="primary" sx={{ mr: 1 }} />
                            <Chip label={`Year: ${book.year}`} variant="outlined" />
                        </Box>
                        
                        <Typography variant="body1" paragraph sx={{ mt: 3, mb: 3 }}>
                            **Description:** {book.description}
                        </Typography>
                        
                        <Box sx={{ mt: 2, borderTop: '1px solid #eee', pt: 2 }}>
                            <Stack spacing={1}>
                                <Typography variant="subtitle1">
                                    **Price:** <span style={{ color: 'green', fontWeight: 'bold' }}>${book.price}</span>
                                </Typography>
                                <Typography variant="subtitle1">
                                    **Availability:** {book.available ? (
                                        <span style={{ color: 'green', fontWeight: 'bold' }}> In Stock</span>
                                    ) : (
                                        <span style={{ color: 'red', fontWeight: 'bold' }}> Out of Stock</span>
                                    )}
                                </Typography>
                                <Typography variant="subtitle1">
                                    **Added By:** {book.addedBy.username} ({book.addedBy.email})
                                </Typography>
                                <Typography variant="subtitle1">
                                    **Added on:** {new Date(book.createdAt).toLocaleDateString()}
                                </Typography>
                            </Stack>
                        </Box>
                    </CardContent>
                </Card>
            </Stack>
        </Container>
    );
}