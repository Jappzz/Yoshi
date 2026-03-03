import { useContext, useEffect } from "react"
import { ContactContext } from "../../../providers/UserContactContext"
import { useForm } from "react-hook-form"
import styles from "../ModalEdit/style.module.scss"

export const ModalEdit = ({ setIsVisible, contactId, contact }) => {
    const { editContact } = useContext(ContactContext)

    const submit = (data) => {
        editContact(data, contactId)
    }
    const { register, handleSubmit, setValue } = useForm({
    })

    useEffect(()=>{
        setValue("name", contact.name)
        setValue("email", contact.email)
        setValue("telephone", contact.telephone)
    }, [contact, setValue])

    return (
        <div className={styles.overlayBox}>
            <div className={styles.header_container}>
                <h3>Editar</h3>
                <button onClick={() => {
                    setIsVisible(false)
                }}>
                    X
                </button>
            </div>

            <form onSubmit={handleSubmit(submit)} className={styles.form_container}>
                <div>
                    <label>Nome Completo: </label>
                    <input type="text"{...register("name")} />
                </div>

                <div>
                    <label>Email:</label>
                    <input type="email" {...register("email")}/>
                </div>

                <div>
                    <label>Telefone</label>
                    <input type="text"{...register("telephone")} />
                </div>

                <button type="submit">Salvar</button>
            </form>
        </div>
    )
}   