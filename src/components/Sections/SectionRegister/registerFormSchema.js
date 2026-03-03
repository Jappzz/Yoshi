import { z } from "zod"

export const registerFormSchema = z.object({
    name: z.string().nonempty("O nome é obrigatório"),
    email: z.string().nonempty("O email é obrigatório").email("Forneça um email válido"),
    telephone: z.string().nonempty("O telefone é obrigatório"),
    password: z.string()
        .nonempty("A Senha é obrigatória")
        .min(8, "São necessárias pelo menos oito caracteres")
        .regex(/[A-Z]+/, "É necessário pelo menos uma letra maiúscula")
        .regex(/[a-z]+/, "É necessário pelo menos uma letra minúscula")
        .regex(/[0-9]+/, "É necessário pelo menos um número"),
    confirmPassword: z.string().nonempty("Confirmar senha é obrigatória"),
}).refine(({ password, confirmPassword }) => password === confirmPassword, {
    message: "As senhas não correspondem",
    path: [ "confirmPassword" ]

})