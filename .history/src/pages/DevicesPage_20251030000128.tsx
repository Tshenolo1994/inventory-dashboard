import React from "react";
import { Box } from "@mui/material";
import StatsOverview from "../components/StatsOverview";

export default function DevicesPage() {
  return (
    <Box pde>
      <StatsOverview />
      {/* ↓ Table card will go here next */}
      {/* <DeviceTable /> */}
    </Box>
  );
}