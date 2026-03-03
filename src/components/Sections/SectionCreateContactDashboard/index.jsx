import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { createContactFormSchema } from "./createContactFormSchema"
import { ContactContext } from "../../../providers/UserContactContext"
import { useContext } from "react"
import styles from "../SectionCreateContactDashboard/style.module.scss"
import { UserContext } from "../../../providers/UserContext"


export const SectionCreateContactDashboard = () => {

    const { register, handleSubmit, formState: { erros }, reset } = useForm({
        resolver: zodResolver(createContactFormSchema)
    })

    const {createContact} = useContext(ContactContext)
    const {user} = useContext(UserContext)
    
    const submit = (data) => {
        createContact(data, reset)
    }
    return(
        <section className={styles.section}>
            <p>Seja Bem-Vindo {user.name}, seu número atual é {user.telephone}</p>
            <form onSubmit={handleSubmit(submit)} className={styles.form}>
                <div>
                    <label>Nome Completo: </label>
                    <input type="text" placeholder="Digite o nome do contato" {...register("name")} />
                </div>
                <div>
                    <label>
                        Email:   
                    </label>
                    <input type="email" placeholder="Digite o email do contato " {...register("email")}/>
                </div>
                <div>
                    <label>Telefone: </label>
                    <input type="text" placeholder="Digite o telefone do contato" {...register("telephone")}/>
                </div>
                <button type="submit">
                    Cadastrar
                </button>
            </form>
        </section>
    )
}