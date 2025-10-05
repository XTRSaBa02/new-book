"use client";
import AuthService from "@/libs/AuthService";
import { RegisterForm } from "@/types/RegisterForm";
import {
  Container,
  Box,
  Card,
  CardContent,
  Typography,
  Stack,
  Button,
  TextField,
} from "@mui/material";
import { useState } from "react";
import type { RegistrationRes } from "@/types/RegisterRes";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setRegisterForm({
      ...registerForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = () => {
    if (registerForm.password !== registerForm.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const data: RegisterForm = {
      username: registerForm.username,
      email: registerForm.email,
      password: registerForm.password,
    };

    AuthService.Register(data).then(async (response) => {
      if (response.status === 201) {
        alert("Registration successful! Please login.");
        router.push("/login"); 
      } else {
        const errorData = await response.json();
        alert(`Registration failed: ${errorData.message || 'Unknown error'}`);
      }
    }).catch(err => {
        alert("Network error. Could not register.");
    });
  };
  
  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Card sx={{ p: 3, boxShadow: 6 }}>
        <CardContent>
          <Typography variant="h4" component="h1" gutterBottom align="center" fontWeight="bold">
            สมัครบัญชี 🚀
          </Typography>
          <Stack spacing={3}>
            <TextField 
              label="Username" 
              name="username" 
              value={registerForm.username} 
              onChange={handleChange} 
              fullWidth 
              variant="outlined" 
              required
            />
            <TextField 
              label="Email" 
              name="email" 
              type="email" 
              value={registerForm.email} 
              onChange={handleChange} 
              fullWidth 
              variant="outlined" 
              required
            />
            <TextField 
              label="Password" 
              name="password" 
              type="password" 
              value={registerForm.password} 
              onChange={handleChange} 
              fullWidth 
              variant="outlined" 
              required
            />
            <TextField 
              label="Confirm Password" 
              name="confirmPassword" 
              type="password" 
              value={registerForm.confirmPassword} 
              onChange={handleChange} 
              fullWidth 
              variant="outlined" 
              required
            />
          </Stack>
        </CardContent>
        <Box sx={{ p: 2, pt: 0 }}>
          <Button onClick={handleRegister} fullWidth variant="contained" size="large">
            Register
          </Button>
        </Box>
      </Card>
    </Container>
  );
}