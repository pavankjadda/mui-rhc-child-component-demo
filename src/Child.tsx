import { TextField } from "@mui/material";
import React from "react";
import { useFormContext } from "react-hook-form";

export function Child() {
  const {
    register,
    formState: { errors },
  } = useFormContext();

  console.log(errors);

  return (
    <>
      <br />
      <TextField
        {...register("title")}
        rows={2}
        sx={{ my: 2 }}
        label="Concept Title"
        type="text"
        variant="filled"
        placeholder="This should be as descriptive as possible "
        error={!!errors.title}
        helperText={
          errors.title
            ? (errors.title?.message as string)
            : "This should be as descriptive as possible"
        }
        required
        fullWidth
        slotProps={{
          htmlInput: { "data-cy": "title" },
        }}
      />
    </>
  );
}
