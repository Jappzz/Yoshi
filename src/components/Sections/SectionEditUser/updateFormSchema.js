import { z } from "zod"

export const updateFormSchema = z.object({
    name: z.string().nonempty("O nome é obrigatório"),
    telephone: z.string().nonempty("O telefone é obrigatório")
    
})