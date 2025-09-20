import * as React from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { LineChart } from "@mui/x-charts/LineChart";
import { mangoFusionPalette } from "@mui/x-charts/colorPalettes";
import { Box, Typography } from "@mui/material";

const defaultSeries = [
  { id: "1", data: [4, 5, 1, 2, 3, 3, 2], area: true, stack: "1" },
  { id: "2", data: [7, 4, 6, 7, 2, 3, 5], area: true, stack: "1" },
  { id: "3", data: [6, 4, 1, 2, 6, 3, 3], area: true, stack: "1" },
  { id: "4", data: [4, 7, 6, 1, 2, 7, 7], area: true, stack: "1" },
  { id: "5", data: [2, 2, 1, 7, 1, 5, 3], area: true, stack: "1" },
  { id: "6", data: [6, 6, 1, 6, 7, 1, 1], area: true, stack: "1" },
  { id: "7", data: [7, 6, 1, 6, 4, 4, 6], area: true, stack: "1" },
  { id: "8", data: [4, 3, 1, 6, 6, 3, 5], area: true, stack: "1" },
  { id: "9", data: [7, 6, 2, 7, 4, 2, 7], area: true, stack: "1" },
].map((item, index) => ({
  ...item,
  color: mangoFusionPalette("light")[index],
}));

export default function Line() {
  const [series, setSeries] = React.useState(defaultSeries);
  const [nbSeries, setNbSeries] = React.useState(3);
  const [skipAnimation, setSkipAnimation] = React.useState(false);

  return (
    <Box
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box sx={{ p: 3, flex: 1 }}>
        {/* عنوان الصفحة */}
        <Typography variant="h4" gutterBottom>
          Sales Trend
        </Typography>

        {/* وصف تحت العنوان */}
        <Typography variant="subtitle1" color="text.secondary" gutterBottom>
          A line chart showing sales performance over the first four months of
          the year to identify growth patterns and fluctuations.
        </Typography>

        {/* اللاين شارت */}
        <LineChart
          xAxis={[{ scaleType: "point", data: ["Jan", "Feb", "Mar", "Apr"] }]}
          series={[
            {
              data: [4000, 3000, 5000, 2500],
              label: "Monthly Sales",
            },
          ]}
          height={400}
        />
      </Box>
      <LineChart
        xAxis={[{ data: [1, 2, 3, 4, 5, 6, 7] }]}
        series={[
          ...series.slice(0, Math.min(nbSeries, 8)).map((s, i) => ({
            ...s,
            id: `series-${i}`, // id جديد
          })),
          ...series.slice(8, 10).map((s, i) => ({
            ...s,
            id: `series-extra-${i}`, // id جديد مختلف
          })),
        ]}
        skipAnimation={skipAnimation}
        height={400}
      />
      <Stack spacing={1} direction="row" flexWrap="wrap">
        <Button
          variant="outlined"
          onClick={() =>
            setSeries((prev) =>
              prev.map((item) => ({
                ...item,
                data: item.data.map((v) =>
                  Math.max(0.5, v - 4 + 8 * Math.random())
                ),
              }))
            )
          }
        >
          randomize
        </Button>
        <Button
          variant="outlined"
          onClick={() => setNbSeries((prev) => prev - 1)}
          disabled={nbSeries === 0}
        >
          remove
        </Button>
        <Button
          variant="outlined"
          onClick={() => setNbSeries((prev) => prev + 1)}
          disabled={nbSeries === 8}
        >
          add
        </Button>
        <FormControlLabel
          checked={skipAnimation}
          control={
            <Checkbox
              onChange={(event) => setSkipAnimation(event.target.checked)}
            />
          }
          label="skipAnimation"
          labelPlacement="end"
        />
      </Stack>
    </Box>
  );
}
