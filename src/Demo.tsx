import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import {FormProvider, SubmitHandler, useForm,} from "react-hook-form";
import {yupResolver} from "@hookform/resolvers/yup";
import {InferType, object, string} from "yup";
import {Child} from "./Child";
import {Button} from "@mui/material";
import React from 'react';


export const createConceptReviewSchema = object({
    name: string().required("Name is Required"),
    title: string().required("Title is Required"),
});

export default function BasicTextFields() {
    const methods = useForm({
        resolver: yupResolver(createConceptReviewSchema),
        mode: "all",
    });
    const {handleSubmit} = methods;

    const saveConceptReview: SubmitHandler<
        InferType<typeof createConceptReviewSchema>
    > = (data) => {
        console.log(data);
    };

    return (
        <Box>
            <h2>Parent</h2>
            <FormProvider {...methods}>
                <form onSubmit={handleSubmit(saveConceptReview)} noValidate>
                    <TextField id="filled-basic" label="Name" variant="filled"/>

                    <Child/>

                    <Button type="submit" variant="contained" color="success">
                        Submit
                    </Button>
                </form>
            </FormProvider>
        </Box>
    );
}
