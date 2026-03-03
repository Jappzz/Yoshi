import { RouterMain } from "./Routes"
import "./styles/index.scss"
import {ToastContainer} from "react-toastify"
import "react-toastify/dist/ReactToastify.css"
function App() {

  return (
    <>
      <RouterMain />
      <ToastContainer autoClose={1.5 * 1000} progressClassName={"custom-toast-progress"} />
    </>
  )
}

export default App