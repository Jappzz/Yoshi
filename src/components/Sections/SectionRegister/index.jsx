import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom"
import { registerFormSchema } from "./registerFormSchema"
import { useContext } from "react"
import { UserContext } from "../../../providers/UserContext"
import styles from "../SectionRegister/style.module.scss"

export const SectionRegister = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(registerFormSchema)
    })

    const { userRegister } = useContext(UserContext)

    const submit = (data) => {
        userRegister(data)
    }

    return (
        <>
            <section className={styles.section_container}>
                <h1>
                    Yoshi.com
                </h1>
                <div className={styles.div}>

                </div>
                <form onSubmit={handleSubmit(submit)} className={styles.form_container}>
                    <div className={styles.div_container}>
                        <div>
                            <div>
                                <label>Nome Completo</label>
                                <input type="text" placeholder="Digite seu nome" {...register("name")} />
                            </div>
                            {<p className="headline">
                                {errors.name?.message}
                            </p>
                            }
                        </div>

                        <div>
                            <div>
                                <label>Telefone</label>
                                <input type="text" placeholder="Digite seu telefone" {...register("telephone")} />
                            </div>
                            {<p className="headline">
                                {errors.telephone?.message}
                            </p>
                            }
                        </div>
                        <div>
                            <div>
                                <label>Email</label>
                                <input type="email" placeholder="Digite seu email" {...register("email")} />

                            </div>
                            {<p className="headline">
                                {errors.email?.message}
                            </p>
                            }
                        </div>

                        <div>
                            <div>
                                <label>Senha</label>
                                <input type="password" placeholder="Digite a sua senha" {...register("password")} />
                            </div>
                            {<p className="headline">
                                {errors.password?.message}
                            </p>
                            }
                        </div>

                        <div>
                            <div>
                                <label>Confirmar Senha</label>
                                <input type="password" placeholder="Digite a sua senha novamente" {...register("confirmPassword")} />
                            </div>
                            {<p className="headline">
                                {errors.confirmPassword?.message}
                            </p>
                            }
                        </div>

                    </div>
                    <button type="submit" className={styles.button_register}>Cadastre-se</button>
                    <div className={styles.div_login}>
                        <p>Já possui uma conta?</p>
                        <Link to="/login">
                            <button className={styles.button_register}>Entrar</button>
                        </Link>
                    </div>
                </form>
            </section>
        </>
    )
}