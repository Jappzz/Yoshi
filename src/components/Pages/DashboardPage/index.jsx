import { ContactList } from "../../ContactList"
import { HeaderDashboard } from "../../Headers/HeaderDashboard"
import { SectionCreateContactDashboard } from "../../Sections/SectionCreateContactDashboard"

export const Dashboard = () => {
    return(
        <>

            <HeaderDashboard/> 
            <main>
                <SectionCreateContactDashboard/>  
                <ContactList/>  
            </main>   
        
        </>
    )
}