import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import AccessibilityNewOutlinedIcon from "@mui/icons-material/AccessibilityNewOutlined";
import VerifiedUserOutlinedIcon from "@mui/icons-material/VerifiedUserOutlined";
import { createTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { Typography } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      light: "#757ce8",
      main: "#3f50b5",
      dark: "#002884",
      contrastText: "#fff",
    },
    secondary: {
      light: "#ff7961",
      main: "#f44336",
      dark: "#ba000d",
      contrastText: "#000",
    },
  },
});

export const columns = [
  { field: "id", headerName: "ID", width: 90 },
  {
    field: "firstName",
    headerName: "First name",
    width: 150,
    editable: true,
    flex: 1,
  },
  {
    field: "lastName",
    headerName: "Last name",
    width: 150,
    editable: true,
  },
  {
    field: "age",
    headerName: "Age",
    type: "number",
    width: 110,
    editable: true,
  },
  {
    field: "Email",
    headerName: "Email",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    flex: 1,
    valueGetter: (value, row) => `${row.Email || ""} `,
  },
  {
    field: "Phone",
    headerName: "Phone",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,

    valueGetter: (value, row) => `${row.Phone || ""} `,
  },
  {
    field: "Access",
    headerName: "Access",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    width: 160,
    valueGetter: (value, row) => `${row.Access || ""} `,
    renderCell: ({ row: { Access } }) => {
      return (
        <Box
          sx={{
            flex: "1",
            backgroundColor:
              Access === "admin"
                ? theme.palette.primary.dark
                : Access === "Manger"
                ? theme.palette.secondary.dark
                : "#3da58a",
            p: "5px",
            mt: "6px",
            width: "99px",
            borderRadius: "5px",
            textAlign: "center",
            display: "flex",
            gap: "9px",
          }}
        >
          {Access === "admin" ? (
            <VerifiedUserOutlinedIcon />
          ) : Access === "Manger" ? (
            <SecurityOutlinedIcon />
          ) : (
            <AccessibilityNewOutlinedIcon />
          )}

          <Typography> {Access} </Typography>
        </Box>
      );
    },
  },
];

export const rows = [
  {
    id: 1,
    lastName: "Snow",
    firstName: "Jon",
    age: 14,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "admin",
  },
  {
    id: 2,
    lastName: "Lannister",
    firstName: "Cersei",
    age: 31,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "Manger",
  },
  {
    id: 3,
    lastName: "Lannister",
    firstName: "Jaime",
    age: 31,
    Email: "ahmedalfouad@hmail.com ",
    Phone: " 01141277698",
    Access: "Manger",
  },
  { id: 4, lastName: "Stark", firstName: "Arya", age: 11, Access: "Manger" },
  {
    id: 5,
    lastName: "Targaryen",
    firstName: "Daenerys",
    age: null,
    Email: "ahmedalfouad@hmail.com ",
    Phone: " 01141277698",
    Access: "admin",
  },
  {
    id: 6,
    lastName: "Melisandre",
    firstName: null,
    age: 150,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "admin",
  },
  {
    id: 7,
    lastName: "Clifford",
    firstName: "Ferrara",
    age: 44,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "Manger",
  },
  {
    id: 8,
    lastName: "Frances",
    firstName: "Rossini",
    age: 36,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "user",
  },
  {
    id: 9,
    lastName: "Roxie",
    firstName: "Harvey",
    age: 65,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "user",
  },
  {
    id: 10,
    lastName: "Roxie",
    firstName: "Harvey",
    age: 65,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "user",
  },
  {
    id: 11,
    lastName: "Roxie",
    firstName: "Harvey",
    age: 65,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "user",
  },
  {
    id: 12,
    lastName: "Roxie",
    firstName: "Harvey",
    age: 65,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "user",
  },
  {
    id: 13,
    lastName: "Roxie",
    firstName: "Harvey",
    age: 65,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "user",
  },
  {
    id: 14,
    lastName: "Roxie",
    firstName: "Harvey",
    age: 65,
    Email: "ahmedalfouad@hmail.com ",
    Phone: "01141277698",
    Access: "user",
  },
];
