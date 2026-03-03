import { z } from "zod"

export const createContactFormSchema = z.object({
    name: z.string().nonempty("O nome é obrigatório"),
    email: z.string().nonempty("O email é obrigatório").email("O email precisa ser válido"),
    telephone: z.string().nonempty("O telefone é obrigatório")

})