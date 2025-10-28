import * as yup from "yup";

export const defaultSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(2, "Le nom doit contenir au moins 2 caractères")
    .max(50)
    .matches(/^([^0-9]*)$/, "Le nom ne doit pas contenir de chiffres")
    .required("Nom requis"),

  email: yup
    .string()
    .trim()
    .email("Adresse Email invalide")
    .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i, "Format d’Email invalide")
    .max(100, "L’e-mail ne doit pas dépasser 100 caractères")
    .required("Email requis"),

  text: yup.string().trim().notRequired().max(2000, "Maximum 2000 caractères"),
});
