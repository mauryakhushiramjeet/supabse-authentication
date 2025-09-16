import * as Yup from "yup";

export const signupSchemaValidation = Yup.object({
  name: Yup.string().min(2).required(),
  email: Yup.string().email("Invalide email address").required(),
  adderss: Yup.string().required(),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .min(10, "Phone number must be at least 10 digits")
    .max(10, "Phone number must be at least 10 digits")
    .required(),
  password: Yup.string().min(6).required(),
});

export const loginSchemaValidation = Yup.object({
  email: Yup.string().email("Invalide email address").required(),
  password: Yup.string().min(6).required(),
});
export const forgotPasswordSchemaValidation = Yup.object({
  email: Yup.string().email("Invalide email address").required(),
});
export const resetPasswordSchemaValidation = Yup.object({
  password: Yup.string().min(6).required(),
  confirmPassword: Yup.string()
    .required("confirmPassword is required")
    .min(6)
    .required(),
});
