import * as React from "react";
import Typography from "@mui/material/Typography";
import { BarChart } from "@mui/x-charts/BarChart";
import Box from "@mui/material/Box";

import { balanceSheet, valueFormatter } from "../components/BalanceSheet";

const config = {
  height: 350,
  margin: { left: 0 },
  yAxis: [{ width: 50, valueFormatter }],
  hideLegend: true,
};

export default function StackBars() {
  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ p: 3 }}>
        {/* عنوان الصفحة */}
        <Typography variant="h4" gutterBottom>
          Sales Overview
        </Typography>

        {/* وصف تحت العنوان */}
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          A visual representation of monthly sales performance to help track
          growth and identify trends.
        </Typography>
      </Box>
      <Typography>Netflix balance sheet</Typography>
      <BarChart
        dataset={balanceSheet}
        series={[
          { id: "currAss", dataKey: "currAss", stack: "assets" },
          { id: "nCurrAss", dataKey: "nCurrAss", stack: "assets" },
          { id: "curLia", dataKey: "curLia", stack: "liability" },
          { id: "nCurLia", dataKey: "nCurLia", stack: "liability" },
          { id: "capStock", dataKey: "capStock", stack: "equity" },
          { id: "retEarn", dataKey: "retEarn", stack: "equity" },
          { id: "treas", dataKey: "treas", stack: "equity" },
        ]}
        xAxis={[{ dataKey: "year" }]}
        {...config}
      />
    </Box>
  );
}
