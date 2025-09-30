import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  CircularProgress,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import api from "../utils/axios";
import { setUser } from "../features/userSlice";
import toast from "react-hot-toast";

function UpdateProfile() {
  const { token, user } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    firstname: user?.firstname || "",
    lastname: user?.lastname || "",
    mobile: user?.mobile || "",
    email: user?.email || "",
    extraCurricularActivities: user?.extraCurricularActivities || "",
  });

  const [certificate10, setCertificate10] = useState(null);
  const [certificate12, setCertificate12] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData({
      firstname: user?.firstname || "",
      lastname: user?.lastname || "",
      mobile: user?.mobile || "",
      email: user?.email || "",
      extraCurricularActivities: user?.extraCurricularActivities || "",
    });
  }, [user]);

  const handleChange = (e) => {
    if (e.target.name === "email") return;
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.name === "certificate10") {
      setCertificate10(e.target.files[0]);
    } else if (e.target.name === "certificate12") {
      setCertificate12(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const payload = new FormData();
    payload.append("firstname", formData.firstname);
    payload.append("lastname", formData.lastname);
    payload.append("mobile", formData.mobile);

    payload.append(
      "extraCurricularActivities",
      formData.extraCurricularActivities
    );

    if (certificate10) {
      payload.append("certificate10", certificate10);
    }
    if (certificate12) {
      payload.append("certificate12", certificate12);
    }

    try {
      const res = await api.put("/api/update-profile", payload, {
        headers: {
          Authorization: token,
          "Content-Type": "multipart/form-data",
        },
      });
      if (res.data.success) {
        dispatch(setUser({ user: res.data.user, token }));
        toast.success("Profile updated successfully!");
      }
    } catch (error) {
      console.error("Error updating profile", error);
      toast.error("Error updating profile");
    }
    setLoading(false);
  };

  return (
    <Card
      sx={{
        maxWidth: 800,
        mx: "auto",
        mt: 4,
        p: 2,
        borderRadius: 2,

        backdropFilter: "blur(7px)",
        background: "rgba(255, 255, 255, 0.2)",
        boxShadow: 3,

        color: "#000",
        "& .MuiInputLabel-root": {
          color: "#000",
          fontSize: "1rem",
          fontWeight: "bold",
        },
        "& .MuiOutlinedInput-root": {
          color: "#000",
          fontSize: "1rem",
          fontWeight: "bold",
          "& fieldset": {
            borderColor: "#000",
          },
          "&:hover fieldset": {
            borderColor: "#000",
          },
          "&.Mui-focused fieldset": {
            borderColor: "#000",
          },
        },
      }}
    >
      <CardHeader
        title="Update Profile"
        sx={{ textAlign: "center", pb: 0, color: "#000" }}
        titleTypographyProps={{ sx: { fontSize: "2rem", fontWeight: "bold" } }}
      />
      <CardContent>
        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="First Name"
                name="firstname"
                value={formData.firstname}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Last Name"
                name="lastname"
                value={formData.lastname}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                value={formData.email}
                InputProps={{ readOnly: true }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Extra Curricular Activities"
                name="extraCurricularActivities"
                value={formData.extraCurricularActivities}
                onChange={handleChange}
                placeholder="Enter your extracurricular activities"
                required
              />
            </Grid>
            {user?.certificate10 && (
              <Grid item xs={12}>
                <Typography
                  variant="body2"
                  sx={{ fontSize: "1rem", fontWeight: "bold", color: "#000" }}
                >
                  Current 10th Certificate: {user.certificate10}
                </Typography>
              </Grid>
            )}
            {user?.certificate12 && (
              <Grid item xs={12}>
                <Typography
                  variant="body2"
                  sx={{ fontSize: "1rem", fontWeight: "bold", color: "#000" }}
                >
                  Current 12th Certificate: {user.certificate12}
                </Typography>
              </Grid>
            )}
            <Grid item xs={12} sm={6}>
              <Button variant="contained" component="label" fullWidth>
                {certificate10
                  ? "New 10th Certificate Selected"
                  : "Update 10th Certificate"}
                <input
                  type="file"
                  name="certificate10"
                  hidden
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </Button>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Button variant="contained" component="label" fullWidth>
                {certificate12
                  ? "New 12th Certificate Selected"
                  : "Update 12th Certificate"}
                <input
                  type="file"
                  name="certificate12"
                  hidden
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </Button>
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                disabled={loading}
              >
                {loading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  "Update Profile"
                )}
              </Button>
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
}

export default UpdateProfile;
