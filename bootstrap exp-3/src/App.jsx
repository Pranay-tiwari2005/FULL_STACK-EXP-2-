import React, { useState } from "react";
import {
  Button,
  TextField,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar
} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [registered, setRegistered] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = () => {
    if (!name || !email || !phone || !password) {
      setError("⚠️ Please fill all the details");
      return;
    }
    setError("");
    setRegistered(true);
  };

  const handleOk = () => {
    // reset everything
    setName("");
    setEmail("");
    setPhone("");
    setPassword("");
    setRegistered(false);
    setError("");
  };

  return (
    <Box className="page">
      <Card className="card" elevation={12}>
        <CardContent>

          <Avatar className="avatar">
            <PersonIcon />
          </Avatar>

          <Typography variant="h5" align="center" gutterBottom>
            User Registration
          </Typography>

          <Typography
            variant="body2"
            align="center"
            color="text.secondary"
            mb={3}
          >
            Material UI – Experiment 3
          </Typography>

          {!registered ? (
            <>
              <TextField
                label="Name"
                fullWidth
                margin="normal"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />

              <TextField
                label="Email"
                type="email"
                fullWidth
                margin="normal"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <TextField
                label="Phone Number"
                type="tel"
                fullWidth
                margin="normal"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />

              <TextField
                label="Password"
                type="password"
                fullWidth
                margin="normal"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              {error && (
                <Typography color="error" align="center" mt={1}>
                  {error}
                </Typography>
              )}

              <Button
                variant="contained"
                size="large"
                fullWidth
                sx={{ mt: 2 }}
                onClick={handleRegister}
              >
                Register
              </Button>
            </>
          ) : (
            <>
              <Typography
                variant="h6"
                align="center"
                color="success.main"
                sx={{ mt: 3, mb: 2 }}
              >
                ✅ Registered Successfully
              </Typography>

              <Button
                variant="outlined"
                fullWidth
                onClick={handleOk}
              >
                OK
              </Button>
            </>
          )}

        </CardContent>
      </Card>
    </Box>
  );
}

export default App;