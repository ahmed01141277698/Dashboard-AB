import { PieChart } from "@mui/x-charts/PieChart";
import { Paper, Stack, Typography } from "@mui/material";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import PointOfSaleOutlinedIcon from "@mui/icons-material/PointOfSaleOutlined";
import PersonAddAlt1OutlinedIcon from "@mui/icons-material/PersonAddAlt1Outlined";
import TrafficOutlinedIcon from "@mui/icons-material/TrafficOutlined";

// بيانات الباي شارت
const dataOne = [
  { id: 1, label: "Group A", value: 400, color: "#0088FE" },
  { id: 2, label: "Group D", value: 200, color: "#FF8042" },
];

const dataTwo = [
  { id: 3, label: "Group B", value: 300, color: "#00C49F" },
  { id: 4, label: "Group C", value: 300, color: "#FFBB28" },
];

const dataThree = [
  { id: 5, label: "Group A", value: 400, color: "#0088FE" },
  { id: 6, label: "Group B", value: 300, color: "#00C49F" },
];

const fourthData = [
  { id: 7, label: "Group A", value: 400, color: "#0088FE" },
  { id: 8, label: "Group B", value: 300, color: "#00C49F" },
  { id: 9, label: "Group D", value: 200, color: "#FF8042" },
];

// إعدادات الباي شارت
const settings = {
  margin: { right: 5 },
  width: 80,
  height: 80,
  hideLegend: true,
};

// ستايل الأيقونات
const arcLabel = {
  fontSize: "40px",
  color: "#4cceac",
  backgroundColor: "#33373e",
  borderRadius: "5px",
};

// مصفوفة البطاقات
const cardsData = [
  {
    id: "pie-1",
    icon: <MailOutlinedIcon sx={arcLabel} />,
    value: "12.361",
    label: "Emails Sent",
    data: dataOne,
    percent: "40%",
  },
  {
    id: "pie-2",
    icon: <PointOfSaleOutlinedIcon sx={arcLabel} />,
    value: "431.225",
    label: "Sales Obtained",
    data: dataTwo,
    percent: "70%",
  },
  {
    id: "pie-3",
    icon: <PersonAddAlt1OutlinedIcon sx={arcLabel} />,
    value: "32.000",
    label: "New Clients",
    data: dataThree,
    percent: "50%",
  },
  {
    id: "pie-4",
    icon: <TrafficOutlinedIcon sx={arcLabel} />,
    value: "1.325.134",
    label: "Traffic Received",
    data: fourthData,
    percent: "30%",
  },
];

export default function DonutChart() {
  return (
    <Stack
      sx={{ flexGrow: 1, mt: 2 }}
      display={"flex"}
      direction="row"
      spacing={3}
      justifyContent="center"
      alignItems="center"
      flex={1}
    >
      {cardsData.map((card) => (
        <Paper
          key={card.id}
          sx={{
            p: 3,
            minWidth: 250,
            gap: 5,
            display: "flex",
            flexDirection: "row",
            flex: 1,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 5,
          }}
          elevation={3}
        >
          <Stack
            direction="column"
            spacing={2}
            justifyContent="center"
            alignItems="center"
          >
            {card.icon}
            <Typography variant="h6">{card.value}</Typography>
            <Typography variant="h6">{card.label}</Typography>
          </Stack>
          <Stack
            direction="column"
            spacing={2}
            justifyContent="center"
            alignItems="center"
          >
            <PieChart
              sx={{ fontSize: "0.7rem" }}
              series={[
                {
                  id: card.id,
                  innerRadius: 20,
                  outerRadius: 40,
                  data: card.data,
                },
              ]}
              {...settings}
            />
            <Typography variant="h6">{card.percent}</Typography>
          </Stack>
        </Paper>
      ))}
    </Stack>
  );
}
