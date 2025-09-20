import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import { Typography } from "@mui/material";
import { columns, rows } from "../components/DataAllprogect";
import { createTheme } from "@mui/material/styles";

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

export default function Manage() {
  return (
    <Box sx={{ height: 450, width: "100%", mx: "auto", mb: 10 }}>
      <Typography
        sx={{
          color: theme.palette.primary.dark,
          p: "10px",
          ml: "10px",
        }}
      >
        <h1>TEAM</h1>
        <h3>Managing The Team Members</h3>
      </Typography>
      <DataGrid
        rows={rows}
        // @ts-ignore
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 8,
            },
          },
        }}
        pageSizeOptions={[6]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </Box>
  );
}
