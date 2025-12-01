import { useFormContext } from "react-hook-form";
import { Autocomplete, Grid, TextField } from "@mui/material";

export function Child() {
  const {
    control,
    register,
    formState: { errors },
  } = useFormContext();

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
