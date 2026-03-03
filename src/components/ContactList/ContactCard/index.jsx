import trash from "../../../assets/trash.svg"
import pencil from "../../../assets/pencil.svg"
import styles from "../ContactCard/style.module.scss"
import { useContext, useState } from "react"
import { ContactContext } from "../../../providers/UserContactContext"
import { ModalEdit } from "../../Modals/ModalEdit"

export const ContactCard = ({ contact }) => {
    const { deleteContact } = useContext(ContactContext)

    const [ isVisible, setIsVisible ] = useState(false)

    return (

        <>
            <li className={styles.li}>
                <div className={styles.infos}>
                    <h3>{contact.name}</h3>
                    <h3>
                        {contact.email}
                    </h3>
                    <h3>
                        {contact.telephone}
                    </h3>
                </div>
                <div className={styles.div_buttons}>
                    <button onClick={() => {
                        setIsVisible(true)
                    }}>
                        <img src={pencil} alt="edit" />

                    </button>
                    <button onClick={() => deleteContact(contact.id)}>
                        <img src={trash} alt="delete" className={styles.logo_trash} />

                    </button>
                </div>

            </li>
            <div>
                {isVisible ? <ModalEdit setIsVisible={setIsVisible} contactId={contact.id} contact={contact} /> : false}
            </div>
        </>

    )
}