import * as yup from "yup";

export const collaboratorSchema = yup.object({
  firstName: yup.string().required("First name is required"),
  lastName: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup
    .string()
    .min(6, "Phone too short")
    .required("Phone number is required"),
});

export const kitSchema = yup.object({
  address: yup.string().when("$selectedBox", {
    is: 1,
    then: (schema) => schema.required("Address is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
  numberOfBoxes: yup
    .number()
    .min(1)
    .when("$selectedBox", {
      is: 1,
      then: (schema) => schema.required("Number of boxes is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
  shippingDate: yup.string().when("$selectedBox", {
    is: 1,
    then: (schema) => schema.required("Shipping date is required"),
    otherwise: (schema) => schema.notRequired(),
  }),
});

export const orderSchema = yup.object({
  collaborators: yup
    .array()
    .of(yup.string())
    .min(1, "Select at least one collaborator"),
  protectionPlan: yup.string().nullable().required("Select a protection plan"),
});
