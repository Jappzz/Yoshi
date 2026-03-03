import { createContext, useEffect, useState } from "react";
import { api } from "../services/api"
import {toast} from "react-toastify"


export const ContactContext = createContext({})

export const ContactProvider = ({children}) => {
    const [contactList, setContactList] = useState([])

    useEffect(() => {
        const userToken = localStorage.getItem("@TOKEN")
        const getContact = async() => {
            try{
                const {data} = await api.get("/contacts", {headers: {
                    Authorization: `Bearer ${userToken}`
                }})
                setContactList(data.contacts)
            }catch(error){
                console.log(error)
            }
        }
        getContact()
    }, [])



    const createContact = async(formData, reset) => {
        const userToken = localStorage.getItem("@TOKEN")

        try{
            const { data } = await api.post("/contacts", formData, {
                headers: {
                    Authorization:`Bearer ${userToken}`
                }
            
            })
            console.log(data)
            setContactList([...contactList, data])
            reset()
            toast.success("Contato criado com sucesso. ")

            
        }catch(error){
            console.log(error.response)
            toast.error("Não foi possível criar o contato, tente novamente mais tarde...")
        }
    }

    const deleteContact = async(contactId) => {
        const userToken = localStorage.getItem("@TOKEN")

        try{
            await api.delete(`/contacts/${contactId}`, {
                headers:{
                    Authorization: `Bearer ${userToken}`
                }
            })
            const newContactList = contactList.filter(contact => contact.id !== contactId)
            setContactList(newContactList)
            toast.success("Contato excluido com sucesso. ")
        }catch(error){
            toast.error("Não foi possível excluir o contato, tente novamente mais tarde...")
        }
    }

    const editContact = async(formData, contactId) => {

        const userToken = localStorage.getItem("@TOKEN")

        try{
            const {data} = await api.patch(`/contacts/${contactId}`, formData,{
                headers:{
                    Authorization: `Bearer ${userToken}`
                }
            })

            const newContactList = contactList.map(contact => {
                if(contact.id === contactId){
                    return data
                }else{
                    return contact
                }
            })
            setContactList(newContactList)
            toast.success("Contato atualizado com sucesso")
        }catch(error){
            toast.error("Não foi possível atualizar o contato, tente novamente mais tarde...")
        }
    }

    return(
        <ContactContext.Provider value={{createContact, setContactList, contactList, deleteContact, editContact}}>
            {children}
        </ContactContext.Provider>    
    )

    
}