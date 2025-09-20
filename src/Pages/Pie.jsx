import { PieChart, pieArcLabelClasses } from "@mui/x-charts/PieChart";
import { desktopOS, valueFormatter } from "../components/webUsageStats";
import Typography from "@mui/material/Typography";
import { Box } from "@mui/material";

const size = {
  width: 200,
  height: 200,
};

const data = {
  data: desktopOS,
  valueFormatter,
};
export default function PieArcLabel() {
  return (
    <Box
      sx={{
        p: 3,
      }}
    >
      <Box sx={{ p: 3, display: "flex", flexDirection: "column" }}>
        {/* عنوان الصفحة */}
        <Typography variant="h4" gutterBottom flex={1}>
          Sales Distribution
        </Typography>

        {/* وصف تحت العنوان */}
        <Typography
          variant="subtitle1"
          color="text.secondary"
          gutterBottom
          flex={1}
        >
          A breakdown of sales by category to visualize the contribution of each
          segment to the overall revenue.
        </Typography>
      </Box>
      <Box
        sx={{
          p: 3,
          display: "flex",
          gap: 3,
          flexWrap: "wrap",
          flexDirection: "row",
          flex: 1,
        }}
      >
        {/* الباي شارت */}
        <PieChart
          series={[
            {
              data: [
                { id: 0, value: 40, label: "Electronics" },
                { id: 1, value: 30, label: "Clothing" },
                { id: 2, value: 20, label: "Furniture" },
                { id: 3, value: 10, label: "Books" },
              ],
            },
          ]}
          width={400}
          height={200}
        />
        <PieChart
          series={[
            {
              arcLabel: (item) => `${item.value}%`,
              arcLabelMinAngle: 35,
              arcLabelRadius: "60%",
              ...data,
            },
          ]}
          sx={{
            [`& .${pieArcLabelClasses.root}`]: {
              fontWeight: "bold",
            },
          }}
          {...size}
        />
      </Box>
    </Box>
  );
}
