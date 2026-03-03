import { useContext } from "react"
import { UserContext } from "../../../providers/UserContext"
import styles from "../ModalTab/style.module.scss"
import { useNavigate } from "react-router-dom"
import userIcon from "../../../assets/user.svg"


export const ModalTab = ({ setIsVisible }) => {

    const { userLogout } = useContext(UserContext)

    const navigate = useNavigate()

    const { user } = useContext(UserContext)
    return (
        <div className={styles.modal_container}>
            <div className={styles.header_container}>
                <div>
                    <img src={userIcon} alt="user" />
                    <h3>{user.name}</h3>
                </div>
                <button onClick={() => setIsVisible(false)}>X</button>

            </div>

            <div className={styles.div_container}>
                <button className={styles.button_edit} onClick={() => navigate("/edit")}>Editar Perfil</button>

                <button className={styles.button_exit} onClick={() => userLogout()}>Sair</button>
            </div>
        </div>
    )
}   