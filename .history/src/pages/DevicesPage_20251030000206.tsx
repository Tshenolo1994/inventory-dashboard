import React from "react";
import { Box, Container } from "@mui/material";
import StatsOverview from "../components/StatsOverview";
import DeviceTable from "../components/DeviceTable";

export default function DevicesPage() {
  return (
    <Box sx={{ width: "100%", py: 3 }}>
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <StatsOverview />
        <DeviceTable />
      </Container>
    </Box>
  );
}