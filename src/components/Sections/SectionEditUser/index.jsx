import { useNavigate } from "react-router-dom"
import back from "../../../assets/back.svg"
import styles from "../SectionEditUser/style.module.scss"
import { useForm } from "react-hook-form"
import { useContext, useEffect } from "react"
import { UserContext } from "../../../providers/UserContext"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateFormSchema } from "./updateFormSchema"



export const SectionEditUser = () => {
    const navigate = useNavigate()

    const {register, handleSubmit, setValue, formState:{errors}} = useForm({
        resolver: zodResolver(updateFormSchema)
    })

    const {userEdit, user} = useContext(UserContext)

    useEffect(() => {
        setValue("name", user.name)
        setValue("telephone", user.telephone)
    }, [user, setValue])


    const submit = (data) => {
        userEdit(data)
    }

    return(
        <section>
            <button className={styles.button_back} onClick={()=> navigate("/dashboard")}>
                <img src={back} alt="button back" />
            </button>

            <div className={styles.div_container}>
                <div>
                    <h1>Perfil</h1>
                    <span onClick={() => navigate("/update-password")} className={styles.span_button}>Para modificar a sua senha clique aqui</span>
                </div>
                <form onSubmit={handleSubmit(submit)} className={styles.form_container}>
                    <div>
                        <label>Nome Completo</label>
                        <input type="text" {...register("name")} />
                        {<p>
                            {errors.name?.message} 
                        </p>
                        }
                    </div>

                    <div>
                        <label>Telefone</label>
                        <input type="text"{...register("telephone")} />
                        {<p>
                            {errors.telephone?.message} 
                        </p>
                        }
                    </div>

                    <button type="submit">Salvar</button>
                </form>
            </div>

        </section>    
    )
}