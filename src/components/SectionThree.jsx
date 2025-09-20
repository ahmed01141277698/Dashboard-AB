import { Box, Paper, Stack, Typography } from "@mui/material";
import { PieChart } from "@mui/x-charts/PieChart";
import { balanceSheet, valueFormatter } from "../components/BalanceSheet";
import { BarChart } from "@mui/x-charts/BarChart";

import { ResponsiveChoroplethCanvas } from "@nivo/geo";
import worldGeo from "./world_countries.json"; // ملف GeoJSON
import { worldCountries } from "./data"; // بيانات الدول

const MyChoroplethCanvas = () => (
  <ResponsiveChoroplethCanvas
    data={worldCountries}
    features={worldGeo.features}
    margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
    colors="RdBu"
    domain={[0, 1000000]}
    unknownColor="#101b42"
    label="properties.name"
    valueFormat=".2s"
    projectionType="naturalEarth1"
    projectionScale={120}
    projectionTranslation={[0.5, 0.5]}
    projectionRotation={[0, 0, 0]}
    enableGraticule={true}
    graticuleLineWidth={1}
    graticuleLineColor="#790c0c"
    borderColor="#101b42"
    legends={[
      {
        anchor: "bottom-left",
        direction: "column",
        justify: true,
        translateX: 20,
        translateY: -60,
        itemsSpacing: 0,
        itemWidth: 92,
        itemHeight: 18,
        itemDirection: "left-to-right",
        itemOpacity: 0.85,
        symbolSize: 17,
      },
    ]}
  />
);
const config = {
  height: 350,
  margin: { left: 0 },
  yAxis: [{ width: 50, valueFormatter }],
};

const data = [
  { id: 5, label: "Group A", value: 400, color: "#0088FE" },
  { id: 6, label: "Group B", value: 300, color: "#00C49F" },
];

const settings = {
  margin: { right: 5 },
  width: 150,
  height: 150,
  hideLegend: false,
};
const SectionThree = () => {
  return (
    <Stack
      sx={{ flexGrow: 1, mt: 2 }}
      display={"flex"}
      direction="row"
      spacing={3}
      justifyContent="space-between"
      // alignItems="center"
      flex={1}
    >
      <Paper
        sx={{
          p: 4,
          minWidth: 350,
          display: "flex",
          flexDirection: "column",
          gap: 5,
          justifyContent: "start",
          alignItems: "center",
          borderRadius: 5,
        }}
      >
        <Typography variant="h6">Group Distribution</Typography>

        <PieChart
          sx={{ fontSize: "0.7rem", flex: 1 }}
          series={[
            {
              innerRadius: 40,
              outerRadius: 80,
              data: data,
            },
          ]}
          {...settings}
        />

        <Typography variant="body2" color="text.secondary">
          {data.map((item) => (
            <div key={item.id}>
              {item.label}: {item.value}
            </div>
          ))}
        </Typography>
      </Paper>

      <Paper
        sx={{
          p: 4,
          minWidth: 350,
          display: "flex",
          flexDirection: "column",
          gap: 5,
          justifyContent: "start",
          alignItems: "center",
          borderRadius: 5,
          width: "100%",
        }}
      >
        <Box sx={{ width: "100%" }}>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            A visual representation of monthly sales performance to help track
            growth and identify trends.
          </Typography>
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
      </Paper>

      <Paper
        sx={{
          p: 4,
          minWidth: 350,
          display: "flex",
          flexDirection: "column",
          gap: 5,
          justifyContent: "start",
          alignItems: "center",
          borderRadius: 5,
          flex: 1,
        }}
      >
        <Typography variant="h6">Geography Based Insights</Typography>
        <Box sx={{ mb: 2, width: "100%", height: 400 }}>
          <MyChoroplethCanvas />
        </Box>
      </Paper>
    </Stack>
  );
};

export default SectionThree;
