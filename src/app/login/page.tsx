"use client";
import React, { useState } from "react";
import { Box, Button, TextField, Typography, Container, Card, CardContent, Stack } from "@mui/material";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setLoginForm({
      ...loginForm,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSignIn = () => {
    const userInput = {
      email: loginForm.email,
      password: loginForm.password,
    };
    
    fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userInput),
    })
    .then(async (res) => {
      if (res.ok) {
        const data = await res.json();
        const token = data.token;
        if (token) {
          localStorage.setItem("token", token);
          router.push("/");
        }
      } else {
        const errorData = await res.json();
        setError(errorData.message || "Invalid credentials. Please try again.");
      }
    })
    .catch((err) => {
      setError("Network error. Could not connect to the server.");
    });
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ p: 3, boxShadow: 6 }}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight="bold">
            สวัสดีครับ ต้อนรับสู่ Book App!
          </Typography>
          <Stack spacing={3}>
            <TextField 
              label="Email" 
              name="email" 
              type="email" 
              value={loginForm.email} 
              onChange={handleChange} 
              fullWidth 
              variant="outlined" 
              required
            />
            <TextField 
              label="Password" 
              name="password" 
              type="password" 
              value={loginForm.password} 
              onChange={handleChange} 
              fullWidth 
              variant="outlined" 
              required
            />
          </Stack>
          {error && (
            <Typography color="error" variant="body2" sx={{ mt: 1 }}>
              {error}
            </Typography>
          )}
        </CardContent>
        <Box sx={{ p: 2, pt: 0 }}>
          <Button variant="contained" fullWidth onClick={handleSignIn} size="large">
            Sign In
          </Button>
          <Button fullWidth onClick={() => router.push('/register')} sx={{ mt: 1 }}>
            ฮั่นแหน่! ยังไม่มีบัญชีใช่มั้ยล่ะ?
          </Button>
        </Box>
      </Card>
    </Container>
  );
}