import { createContext, useEffect, useState } from "react"
import { api } from "../services/api.js"
import { useNavigate } from "react-router-dom"
import { toast } from "react-toastify"

export const UserContext = createContext({})

export const UserProvider = ({ children }) => {
    const [ user, setUser ] = useState(null)

    const navigate = useNavigate()

    useEffect(() => {
        const userToken = localStorage.getItem("@TOKEN");

        const getUser = async () => {
            try {
                if (userToken) {
                    const { data } = await api.get("/users", {
                        headers: {
                            Authorization: `Bearer ${userToken}`
                        }
                    });
                    setUser(data);
                }
            } catch (error) {
                console.log(error);
            }
        };

        getUser();
    }, []);

    const userLogin = async (formData, reset) => {
        try {
            const { data } = await api.post("/login", formData)
            localStorage.setItem("@TOKEN", data.token)

            reset()
        
            const userToken = localStorage.getItem("@TOKEN")
            const user = await api.get("/users", {
                headers: {
                    Authorization: `Bearer ${userToken}`
                }
            })
            setUser(user.data)
            navigate("/dashboard")
        } catch (error) {
            if(error.response.data.message === "Invalid credentials"){
                toast.error("Email ou senha inválidos")
            }else{
                toast.error("Algo deu errado, tente novamente mais tarde...")
            }
        }
    }

    const userRegister = async (data) => {
        try {
            await api.post("/users", data)
    
            toast.success("Cadastro feito com sucesso, redirecionando...")
            setTimeout(() => {
                navigate("/login")
            }, 3000)
        } catch (error) {
            console.log(error.response.data.message)
            if (error.response.data.message === "Email already exists.") {
                toast.error("Este email já existe")
            } else if (error.response.data.message === "Name already exists.") {
                toast.error("Nome já cadastrado, tente outro")
            } else if (error.response.data.message === "Telephone already exists.") {
                toast.error("Telefone já cadastrado, tente outro")
            } else {
                toast.error(error)
            }
        }
    }

    const userEdit = async (data) => {
        const userToken = localStorage.getItem("@TOKEN")

        try {
            api.patch("/users", data, {
                headers:{
                    Authorization:`Bearer ${userToken}`
                }
            })
            toast.success("Conta atualizada com sucesso. ")
        }catch(error){
            console.log(error)
            toast.error("Algo deu errado, tente novamente mais tarde...")
        }
    }

    const userLogout = () => {
        setUser(null)
        localStorage.removeItem("@TOKEN")
        navigate("/")
    }

    return (
        <UserContext.Provider value={{ userLogin, user, userRegister, userEdit, userLogout }}>
            {children}
        </UserContext.Provider>
    )


}