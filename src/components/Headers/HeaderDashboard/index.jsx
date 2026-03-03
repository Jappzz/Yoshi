import { useState } from "react"
import menuIcon from "../../../assets/menu.svg"
import styles from "../HeaderDashboard/style.module.scss"
import { ModalTab } from "../../Modals/ModalTab"
import { useNavigate } from "react-router-dom"

export const HeaderDashboard = () => {
    const navigate = useNavigate()

    const [ isVisible, setIsVisible ] = useState(false)

    return (
        <header className={styles.header}>
            <h1 className={styles.logo} onClick={() => navigate("/dashboard")}>
                Yoshi.com
            </h1>
            <button onClick={() => setIsVisible(true)}>
                <img src={menuIcon} alt="menu" />
            </button>

            {isVisible ? <ModalTab setIsVisible={setIsVisible} /> : false}



        </header>
    )
}