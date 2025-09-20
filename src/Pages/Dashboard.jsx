import { Box, Button } from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import { ThemeProvider, createTheme } from "@mui/material/styles";

import MailDash from "../components/MailDash";
import SectionTwo from "../components/SectionTow";
import SectionThree from "../components/SectionThree";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
const darkTheme = createTheme({
  palette: {
    mode: "dark",
  },
});

// ..............................................................................

const Dashboard = () => {
  const downloadPDF = () => {
    const capture = document.querySelector("#pdf-content");
    // @ts-ignore
    html2canvas(capture).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("dashboard.pdf");
    });
  };

  return (
    <ThemeProvider theme={darkTheme}>
      <Box sx={{ p: 1, m: 2, flexGrow: 1 }} id="pdf-content">
        <div style={{ marginBottom: "16px" }}>
          <h1 style={{ color: "#2196f3" }}>Dashboard</h1>
          <p>
            Welcome to the dashboard! Here you can find an overview of your
            data.
          </p>
        </div>

        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mb: 2,
            borderBottom: "2px solid #eee",
            pb: 1,
            pt: 1,
            fontWeight: "bold",
            flex: 1,

            fontSize: "33px",
          }}
        >
          <Button
            onClick={downloadPDF}
            // @ts-ignore
            variant="solid"
            color="primary"
            startIcon={<DownloadIcon />}
            sx={{
              fontSize: "25px",
              fontFamily: "Arial, sans-serif",
              fontWeight: "bold",
              borderRadius: "8px",
              padding: "10px 20px",
              backgroundColor: "#2196f3", // لبني
              color: "#fff",
              "&:hover": { backgroundColor: "#1976d2" },
            }}
          >
            Download Reports
          </Button>
        </Box>

        {/* ............................................................... */}
        <Box
          sx={{
            flexGrow: 1,

            display: "flex",
            direction: "row",
            justifyContent: "center",
            alignItems: "center",
            mt: 3,
            pb: 3,
            borderBottom: "2px solid #eee",
          }}
        >
          <MailDash />
        </Box>

        <Box sx={{ flexGrow: 1, mt: 3, pb: 3, borderBottom: "2px solid #eee" }}>
          <SectionTwo />
        </Box>
        <Box sx={{ flexGrow: 1, mt: 3, pb: 3 }}>
          <SectionThree />
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default Dashboard;
