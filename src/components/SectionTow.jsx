import { Paper, Stack } from "@mui/material";
import { LineChart } from "@mui/x-charts/LineChart";
import Button from "@mui/joy/Button";
import Card from "@mui/joy/Card";
import CardContent from "@mui/joy/CardContent";
import CardActions from "@mui/joy/CardActions";
import CircularProgress from "@mui/joy/CircularProgress";
import Typography from "@mui/joy/Typography";
import SvgIcon from "@mui/joy/SvgIcon";
import { CssVarsProvider } from "@mui/joy";
const SectionTwo = () => {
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
          p: 3,
          minWidth: 500,
          display: "flex",
          flexDirection: "row",
          flex: 1,

          justifyContent: "center",
          alignItems: "center",
          borderRadius: 5,
        }}
      >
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
        }}
      >
        <CssVarsProvider>
          <Card
            variant="solid"
            color="primary"
            invertedColors
            sx={{ minWidth: 300, height: 200 }}
          >
            <CardContent orientation="horizontal" sx={{ gap: 20 }}>
              <CircularProgress size="lg" determinate value={20}>
                <SvgIcon>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
                    />
                  </svg>
                </SvgIcon>
              </CircularProgress>
              <CardContent>
                <Typography level="body-md">Gross profit</Typography>
                <Typography level="h2">$ 432.6M</Typography>
              </CardContent>
            </CardContent>
            <CardActions>
              <Button variant="soft" size="sm">
                Add to Watchlist
              </Button>
              <Button variant="solid" size="sm">
                See breakdown
              </Button>
            </CardActions>
          </Card>

          {/* الكارد التاني */}
          <Card
            // ستايل مختلف
            color="success" // لون مختلف
            variant="solid"
            invertedColors
            sx={{ minWidth: 300, height: 200 }}
          >
            <CardContent orientation="horizontal" sx={{ gap: 20 }}>
              <CircularProgress size="lg" determinate value={20}>
                <SvgIcon>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={1.5}
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6l4 2"
                    />
                  </svg>
                </SvgIcon>
              </CircularProgress>
              <CardContent>
                <Typography level="body-md">Net Revenue</Typography>
                <Typography level="h2">$ 289.4M</Typography>
              </CardContent>
            </CardContent>
            <CardActions>
              <Button variant="outlined" size="sm">
                Export Data
              </Button>
              <Button variant="soft" size="sm" color="success">
                View Details
              </Button>
            </CardActions>
          </Card>
        </CssVarsProvider>
      </Paper>
    </Stack>
  );
};

export default SectionTwo;
