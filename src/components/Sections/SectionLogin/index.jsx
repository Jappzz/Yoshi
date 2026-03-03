import {Link} from "react-router-dom"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { loginFormSchema } from "./loginFromSchema"
import { useContext } from "react"
import { UserContext } from "../../../providers/UserContext"
import styles from "../SectionLogin/style.module.scss"

export const SectionLogin = () => {

    const {register, handleSubmit, formState: {errors}, reset} = useForm({
        resolver: zodResolver(loginFormSchema)
    })
    
    const {userLogin} = useContext(UserContext)

    const submit = (formData) => {
        console.log(formData)
        userLogin(formData, reset)
    }

    return(
        <>
            <section className={styles.section_container}>
                <form onSubmit={handleSubmit(submit)} className={styles.form_container}>
                    <div className={styles.div_container}>
                        <div>
                            <label>Email</label>
                            <input type="email" placeholder="Digite o seu email" {...register("email")}/>
                            {<p className="headline">
                                {errors.email?.message}
                            </p>
                            }
                        </div>
                        <div>
                            <label>Senha</label>
                            <input type="password" placeholder="Digite a sua senha" {...register("password")}/>
                            {<p className="headline">
                                {errors.password?.message}
                            </p>
                            }
                        </div>
                    </div>
                    <button type="submit">
                        Login
                    </button>
                </form>
                <p className={styles.paragraph}>Ainda não possui uma conta?</p>
                <Link to="/register">
                    <button className={styles.button_register}>
                        Cadastre-se
                    </button>
                </Link>

            </section>
        </>    
    )
}