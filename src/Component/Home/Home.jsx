import React from "react";
import { Box, Typography, Button, Grid } from "@mui/material";

const HeroSection = () => {
  return (
    <Box
      sx={{
        width: "88.6vw",
        height: "100vh",
        position: "relative",
        backgroundImage: `url("/your-image.png")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        
      }}
    >
      {/* Black Overlay */}
      <Box
        sx={{
          position: "absolute",
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          alignItems: "center",
          px: { xs: 3, md: 10 },
        }}
      >
        <Box maxWidth="900px">
          {/* Heading */}
          <Typography
            variant="h2"
            sx={{
              fontWeight: 700,
              color: "#fff",
              lineHeight: 1.2,
              fontSize: { xs: "32px", md: "56px" },
            }}
          >
            Best{" "}
            <Box component="span" sx={{ color: "#ff8d00" }}>
              Social Media Marketing
            </Box>
            <br />
            Agency in India for Leads & Growth
          </Typography>

          {/* Subtext */}
          <Typography
            sx={{
              color: "#fff",
              mt: 2,
              fontSize: { xs: "16px", md: "18px" },
              maxWidth: "700px",
            }}
          >
            Grow your brand steadily with Social Cubicle’s effective and results-based
            strategies. We help businesses attract quality leads, increase engagement,
            and boost revenue through campaigns that blend creativity with data.
          </Typography>

          {/* Button */}
          <Button
            variant="contained"
            sx={{
              mt: 3,
              backgroundColor: "#ff8d00",
              color: "#fff",
              fontSize: "18px",
              px: 3,
              py: 1.5,
              "&:hover": { backgroundColor: "#e57c00" },
            }}
          >
            Book An Appointment
          </Button>

          {/* Stats Section */}
          <Grid container spacing={5} sx={{ mt: 6 }}>
            <Grid item>
              <Typography sx={{ fontSize: "40px", color: "#fff", fontWeight: 700 }}>
                16+
              </Typography>
              <Typography sx={{ color: "#fff", opacity: 0.9 }}>
                Years of Experience
              </Typography>
            </Grid>

            <Grid item>
              <Typography sx={{ fontSize: "40px", color: "#fff", fontWeight: 700 }}>
                650+
              </Typography>
              <Typography sx={{ color: "#fff", opacity: 0.9 }}>
                Clients Served
              </Typography>
            </Grid>

            <Grid item>
              <Typography sx={{ fontSize: "40px", color: "#fff", fontWeight: 700 }}>
                95+
              </Typography>
              <Typography sx={{ color: "#fff", opacity: 0.9 }}>
                Creative Brains
              </Typography>
            </Grid>

            <Grid item>
              <Typography sx={{ fontSize: "40px", color: "#fff", fontWeight: 700 }}>
                35+
              </Typography>
              <Typography sx={{ color: "#fff", opacity: 0.9 }}>
                Content Creators
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Box>
  );
};

export default HeroSection;
