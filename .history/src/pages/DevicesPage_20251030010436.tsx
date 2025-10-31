import React from "react";
import { Box } from "@mui/material";
import StatsOverview from "../components/StatsOverview";
import DeviceTable from "../components/DeviceTable";
export default function DevicesPage() {
  return (
    <Box sx={{ width: "100%", py: 3, px: { xs: 2, sm: 3 } }}>
      <StatsOverview />
      <DeviceTable />
      {/* ↓ Table card will go here next */}
      {/* <DeviceTable /> */}
    </Box>
  );
}
