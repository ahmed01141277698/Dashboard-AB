import React from "react";
import Divider from "@mui/material/Divider";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import HouseOutlinedIcon from "@mui/icons-material/HouseOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import ReceiptOutlinedIcon from "@mui/icons-material/ReceiptOutlined";
import List from "@mui/material/List";
import MuiDrawer from "@mui/material/Drawer";
import { styled, useTheme } from "@mui/material/styles";
import { Link } from "react-router-dom";
import ListItem from "@mui/material/ListItem";
import IconButton from "@mui/material/IconButton";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import TerrainOutlinedIcon from "@mui/icons-material/TerrainOutlined";
import PersonOutlineOutlinedIcon from "@mui/icons-material/PersonOutlineOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import LiveHelpRoundedIcon from "@mui/icons-material/LiveHelpRounded";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import PieChartOutlineOutlinedIcon from "@mui/icons-material/PieChartOutlineOutlined";
import AirlineStopsOutlinedIcon from "@mui/icons-material/AirlineStopsOutlined";
// @ts-ignore
import imogPortfilo from "../img/WhatsApp Image 2025-04-17 at 10.16.10_13b2bf6b.jpg";
import "../index.css";
import { Avatar, Box, Stack, Typography } from "@mui/material";
const drawerWidth = 240;

const openedMixin = (theme) => ({
  width: drawerWidth,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  overflowX: "hidden",
});

const closedMixin = (theme) => ({
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  overflowX: "hidden",
  width: `calc(${theme.spacing(7)} + 1px)`,
  [theme.breakpoints.up("sm")]: {
    width: `calc(${theme.spacing(8)} + 1px)`,
  },
});
const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "open",
})(({ theme }) => ({
  width: drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  variants: [
    {
      props: ({ open }) => open,
      style: {
        ...openedMixin(theme),
        "& .MuiDrawer-paper": openedMixin(theme),
      },
    },
    {
      props: ({ open }) => !open,
      style: {
        ...closedMixin(theme),
        "& .MuiDrawer-paper": closedMixin(theme),
      },
    },
  ],
}));

const DrawerHeader = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",
  padding: theme.spacing(0, 1),
  // necessary for content to be below app bar
  ...theme.mixins.toolbar,
}));

const Nav = ({ open, handleDrawerClose }) => {
  const theme = useTheme();

  return (
    <div>
      <Drawer variant="permanent" open={open}>
        <DrawerHeader>
          <IconButton onClick={handleDrawerClose}>
            {theme.direction === "rtl" ? (
              <ChevronRightIcon />
            ) : (
              <ChevronLeftIcon />
            )}
          </IconButton>
        </DrawerHeader>
        <Divider />
        {open && window.innerWidth > 600 && (
          <Stack
            width={"100%"}
            height={"100%"}
            spacing={2}
            alignItems="center"
            sx={{
              p: 2,

              flex: 1,
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Avatar
              sx={{ width: "100px", height: "100px" }}
              alt="Ahmed duab"
              src={imogPortfilo}
            />

            {open && (
              <>
                <Typography variant="h6">Ahmed duab</Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(12, 12, 202, 0.784)",
                    fontWeight: "bold",
                    fontSize: "20px",
                  }}
                >
                  Admin
                </Typography>
              </>
            )}
          </Stack>
        )}
        <Divider />
        <List>
          {[
            "Dashboard ",
            "Manage Team",
            "Contacts Information",
            "Invoices Balance",
          ].map((text, index) => (
            <Link
              key={text}
              style={{
                textDecoration: "none",
                color: "inherit",
                fontWeight: "bold",
              }}
              to={
                text === "Dashboard"
                  ? "/"
                  : text === "Manage Team"
                  ? "/manage-team"
                  : text === "Contacts Information"
                  ? "/contacts-information"
                  : text === "Invoices Balance"
                  ? "/invoices-balance"
                  : "/"
              }
            >
              <ListItem key={text} disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  sx={[
                    {
                      minHeight: 48,
                      px: 2.5,
                    },
                    open
                      ? {
                          justifyContent: "initial",
                        }
                      : {
                          justifyContent: "center",
                        },
                  ]}
                >
                  <ListItemIcon
                    sx={[
                      {
                        minWidth: 0,
                        justifyContent: "center",
                      },
                      open
                        ? {
                            mr: 3,
                          }
                        : {
                            mr: "auto",
                          },
                    ]}
                    style={{
                      fontSize: "40px",
                      color: "#4cceac",
                      backgroundColor: "#33373e",
                      borderRadius: "5px",
                    }}
                  >
                    {index % 4 === 0 && <HouseOutlinedIcon />}
                    {index % 4 === 1 && <GroupsOutlinedIcon />}
                    {index % 4 === 2 && <ContactsOutlinedIcon />}
                    {index % 4 === 3 && <ReceiptOutlinedIcon />}
                  </ListItemIcon>
                  <ListItemText
                    primary={text}
                    sx={[
                      open
                        ? {
                            opacity: 1,
                          }
                        : {
                            opacity: 0,
                          },
                    ]}
                  />
                </ListItemButton>
              </ListItem>
            </Link>
          ))}
        </List>
        <Divider />
        <List>
          {["Profile Form ", "Calendar", "FAQ Page"].map((text, index) => (
            <Link
              key={text}
              style={{ textDecoration: "none", color: "inherit" }}
              to={
                text === "Profile Form "
                  ? "/profile-form"
                  : text === "Calendar"
                  ? "/calendar"
                  : "/faq"
              }
            >
              <ListItem key={text} disablePadding sx={{ display: "block" }}>
                <ListItemButton
                  sx={[
                    {
                      minHeight: 48,
                      px: 2.5,
                    },
                    open
                      ? {
                          justifyContent: "initial",
                        }
                      : {
                          justifyContent: "center",
                        },
                  ]}
                >
                  <ListItemIcon
                    sx={[
                      {
                        minWidth: 0,
                        justifyContent: "center",
                      },
                      open
                        ? {
                            mr: 3,
                          }
                        : {
                            mr: "auto",
                          },
                    ]}
                    style={{
                      fontSize: "40px",
                      color: "#4cceac",
                      backgroundColor: "#33373e",
                      borderRadius: "5px",
                    }}
                  >
                    {index % 4 === 0 && <PersonOutlineOutlinedIcon />}
                    {index % 4 === 1 && <CalendarMonthOutlinedIcon />}
                    {index % 4 === 2 && <LiveHelpRoundedIcon />}
                  </ListItemIcon>
                  <ListItemText
                    primary={text}
                    sx={[
                      open
                        ? {
                            opacity: 1,
                          }
                        : {
                            opacity: 0,
                          },
                    ]}
                  />
                </ListItemButton>
              </ListItem>{" "}
            </Link>
          ))}
        </List>
        <Divider />
        <List>
          {["Bar Chart", "Pie Chart", "Line Chart", "Geography Chart"].map(
            // @ts-ignore
            (text, index) => (
              <Link
                key={text}
                style={{
                  textDecoration: "none",
                  color: "inherit",
                  fontWeight: "bold",
                  fontSize: "25px",
                }}
                to={
                  text === "Bar Chart"
                    ? "/bar-chart"
                    : text === "Pie Chart"
                    ? "/pie-chart"
                    : text === "Line Chart"
                    ? "/line-chart"
                    : "/geography-chart"
                }
              >
                <ListItem key={text} disablePadding sx={{ display: "block" }}>
                  <ListItemButton
                    sx={[
                      {
                        minHeight: 48,
                        px: 2.5,
                      },
                      open
                        ? {
                            justifyContent: "initial",
                          }
                        : {
                            justifyContent: "center",
                          },
                    ]}
                  >
                    <ListItemIcon
                      sx={[
                        {
                          minWidth: 0,
                          justifyContent: "center",
                        },
                        open
                          ? {
                              mr: 3,
                            }
                          : {
                              mr: "auto",
                            },
                      ]}
                      style={{
                        fontSize: "40px",
                        color: "#4cceac",
                        backgroundColor: "#33373e",
                        borderRadius: "5px",
                      }}
                    >
                      {index % 4 === 0 && <BarChartOutlinedIcon />}
                      {index % 4 === 1 && <PieChartOutlineOutlinedIcon />}
                      {index % 4 === 2 && <AirlineStopsOutlinedIcon />}
                      {index % 4 === 3 && <TerrainOutlinedIcon />}
                    </ListItemIcon>
                    <ListItemText
                      primary={text}
                      sx={[
                        open
                          ? {
                              opacity: 1,
                            }
                          : {
                              opacity: 0,
                            },
                      ]}
                    />
                  </ListItemButton>
                </ListItem>{" "}
              </Link>
            )
          )}
        </List>
      </Drawer>
    </div>
  );
};

export default Nav;
