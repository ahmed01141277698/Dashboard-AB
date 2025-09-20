// @ts-nocheck
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { Button, Typography } from "@mui/material";
import { useForm } from "react-hook-form";
import React, { useState } from "react";

const myMile = {
  email: /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}$/,
  firstName: /^[A-Za-z]+$/,
  lastName: /^[A-Za-z]+$/,
  address: /^[A-Za-z0-9\s,.'-]{3,}$/,
  city: /^[A-Za-z\s]+$/,
  country: /^[A-Za-z\s]+$/,
};

const currencies = [
  { value: "Owner", label: "Owner" },
  { value: "Manager", label: "Manager" },
  { value: "Employee", label: "Employee" },
];

export default function BasicTextFields() {
  const [saved, setSaved] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // هنا الكود اللي يشتغل بعد الضغط
  // @ts-ignore
  const onSubmit = (data) => {
    console.log("Saved:", data);

    // إظهار الرسالة
    setSaved(true);

    // مسح الخانات كلها
    reset();

    // إخفاء الرسالة بعد 5 ثواني
    setTimeout(() => setSaved(false), 5000);

    scrollTo(0, 0);
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      sx={{
        "& > :not(style)": { m: 2, width: "50ch" },
        display: "flex",
        flexDirection: "column",
        gap: "10px",
        alignItems: "center",
        justifyContent: "center",

        flexGrow: 1,
        minHeight: "100vh",
        px: 2,
      }}
      noValidate
      autoComplete="off"
    >
      {saved && (
        <div style={{ color: "green" }}>
          <h1>Profile Saved Successfully!</h1>
        </div>
      )}

      <div style={{ display: "flex", gap: "10px" }}>
        <TextField
          error={Boolean(errors.firstName)}
          helperText={errors.firstName ? "Please enter your first name." : null}
          {...register("firstName", {
            required: true,
            maxLength: 20,
            minLength: 5,
          })}
          fullWidth
          sx={{ m: 1 }}
          label="First Name"
          variant="outlined"
        />
        <TextField
          error={Boolean(errors.lastName)}
          helperText={errors.lastName ? "Please enter your last name." : null}
          {...register("lastName", {
            minLength: 5,
            maxLength: 50,
            required: true,
          })}
          fullWidth
          sx={{ m: 1 }}
          label="Last Name"
          variant="filled"
        />
      </div>
      <TextField
        error={Boolean(errors.email)}
        helperText={errors.email ? "Please enter a valid email." : null}
        {...register("email", {
          pattern: myMile.email,
          minLength: 5,
          maxLength: 200,
          required: true,
        })}
        fullWidth
        sx={{ m: 1 }}
        label="Email"
        variant="standard"
      />
      <TextField
        fullWidth
        sx={{ m: 1 }}
        label="Address"
        variant="standard"
        {...register("address")}
      />
      <TextField
        fullWidth
        sx={{ m: 1 }}
        label="City"
        variant="standard"
        {...register("city")}
      />
      <TextField
        fullWidth
        sx={{ m: 1 }}
        label="Country"
        variant="standard"
        {...register("country")}
      />
      <TextField
        select
        label="Role"
        fullWidth
        sx={{ m: 1 }}
        variant="filled"
        defaultValue=""
        error={Boolean(errors.Role)}
        helperText={errors.Role ? "Please enter a valid Role." : null}
        {...register("Role", { required: true })}
      >
        {currencies.map((option) => (
          <MenuItem key={option.value} value={option.value}>
            {option.label}
          </MenuItem>
        ))}
      </TextField>
      <Box
        sx={{
          "& > :not(style)": { m: 1 },
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Button fullWidth type="submit" variant="contained" color="primary">
          Submit
        </Button>
      </Box>
    </Box>
  );
}
