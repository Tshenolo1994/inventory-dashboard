import React from "react";
import { Box, Container } from "@mui/material";
import StatsOverview from "../components/StatsOverview";

export default function DevicesPage() {
  return (
    <Box sx={{ width: "100%", py: 3 }}>
      {/* Constrain page content like a real app */}
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <StatsOverview />
        {/* ↓ Table card will go here next */}
        {/* <DeviceTable /> */}
      </Container>
    </Box>
  );
}