import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import back from "../../../assets/back.svg"
import { useNavigate } from "react-router-dom"
import { UserContext } from "../../../providers/UserContext"
import { useContext, useEffect } from "react"
import styles from "../SectionUpdatePassword/style.module.scss"
import { updateFormSchema } from "./updateFormSchema"

export const SectionUpdatePassword = () => {
    const navigate = useNavigate()

    const {register, handleSubmit, setValue, formState:{errors}} = useForm({
        resolver: zodResolver(updateFormSchema)
    })

    const {userEdit} = useContext(UserContext)


    const submit = (data) => {
        userEdit(data)
    }

    return(
        <section>
            <button className={styles.button_back} onClick={()=> navigate("/edit")}>
                <img src={back} alt="button back" />
            </button>

            <div className={styles.div_container}>
                <div>
                    <h1>Editar Senha</h1>
                </div>
                <form onSubmit={handleSubmit(submit)} className={styles.form_container}>
                    <div>
                        <label>Senha</label>
                        <input type="password"{...register("password")} />
                        {<p>
                            {errors.password?.message} 
                        </p>
                        }
                    </div>
                    <div>
                        <label>Confirmar Senha</label>
                        <input type="password" {...register("confirmPassword")}/>
                        {<p>
                            {errors.confirmPassword?.message} 
                        </p>
                        }
                    </div>

                    <button type="submit">Salvar</button>
                </form>
            </div>

        </section>    
    )
}