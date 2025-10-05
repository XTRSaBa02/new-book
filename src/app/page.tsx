"use client";
import { useEffect, useState } from "react";
import { 
  Container, 
  Typography, 
  Card, 
  CardContent, 
  CardActionArea, 
  CircularProgress, 
  Box,
  Button,
  CardMedia,
  Stack
} from "@mui/material";
import type { BookResponse, Book } from "../types/book";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Home() {
    const router = useRouter();
    const [booksData, setBooksData] = useState<Book[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const getData = async () => {
            setIsLoading(true);
            try {
                const response = await fetch("http://localhost:3000/api/books");
                if (response.ok) {
                    const data = await response.json();
                    const resData: BookResponse = data;
                    setBooksData(resData.books);
                } else {
                    console.error("Failed to fetch books");
                }
            } catch (error) {
                console.error("An error occurred:", error);
            } finally {
                setIsLoading(false);
            }
        };
        getData();
    }, []);

    return (
        <Container sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h3" component="h1" fontWeight="bold">
                    Book Collection 📚
                </Typography>
                <Button 
                    variant="contained" 
                    color="primary" 
                    onClick={() => router.push('/book/create')}
                >
                    + Create New Book
                </Button>
            </Box>
            
            {isLoading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <Stack spacing={3} sx={{ pt: 2 }}>
                    {booksData.length > 0 ? (
                        booksData.map((book) => (
                            <Box 
                                key={book._id} 
                                sx={{ maxWidth: 600, width: '100%', mx: 'auto' }}
                            >
                                <Link href={`/book/${book._id}`} passHref style={{ textDecoration: 'none' }}>
                                    <Card sx={{ display: 'flex', transition: '0.3s', '&:hover': { boxShadow: 6 } }}>
                                        <CardActionArea sx={{ display: 'flex', alignItems: 'stretch' }}>
                                            
                                            {/* รูปภาพด้านซ้าย */}
                                            <CardMedia
                                                component="img"
                                                sx={{ width: 120, height: 160, objectFit: 'cover' }}
                                                image={book.imageUrl || "/images/placeholder.jpg"}
                                                alt={book.title}
                                            />
                                            
                                            {/* รายละเอียดด้านขวา */}
                                            <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                                <Typography variant="h6" component="h2">
                                                    {book.title}
                                                </Typography>
                                                <Typography color="text.secondary" variant="body2">
                                                    By {book.author}
                                                </Typography>
                                            </CardContent>
                                            
                                        </CardActionArea>
                                    </Card>
                                </Link>
                            </Box>
                        ))
                    ) : (
                        <Typography variant="body1" align="center" sx={{ width: '100%', mt: 4 }}>
                            No books available.
                        </Typography>
                    )}
                </Stack>
            )}
        </Container>
    );
}