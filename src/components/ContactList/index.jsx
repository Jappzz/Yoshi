import { useContext } from "react"
import { ContactContext } from "../../providers/UserContactContext"
import { ContactCard } from "./ContactCard"
import styles from "../ContactList/style.module.scss"

export const ContactList = () => {
    const { contactList } = useContext(ContactContext);
    console.log(contactList);

    return (
        <>
            <p>{contactList.length > 0 ? "" : "Ainda não há nenhum contato..."}</p>
            <ul className={styles.ul}>
                {contactList.map((contact) => (
                    <ContactCard key={contact.id} contact={contact} />
                ))}
            </ul>

        </>
    );
};