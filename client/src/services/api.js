import axios from "axios"
import { setUserData } from "../redux/userSlice"
export const getCurrentUser = async (dispatch) => {
    (`${import.meta.env.VITE_SERVER_URL}/user/getuser`)
    try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/user/getuser`, { withCredentials: true })
        dispatch(setUserData(res.data))
    } catch (err) {
        console.error("Error fetching current user:", err);
    }
}

export const generateNotes = async (data) => {
    try {
        const res = await axios.post(`${import.meta.env.VITE_SERVER_URL}/notes/getResponse`, data, { withCredentials: true })
        return res.data
    } catch (err) {
        console.error("Error generating notes:", err);
        throw err;
    }
}

export const downloadPdf = async (result) => {
    try {
        const res = await axios.post(`${import.meta.env.VITE_SERVER_URL}/pdf/downloadpdf`, { result} , { withCredentials: true, responseType: "blob" })
        const blob = new Blob([res.data], {
            type: "application/pdf"
        })
        const url = window.URL.createObjectURL(blob)
        const link = document.createElement("a");
        link.href = url
        link.download = "ExamNotesAI.pdf"
        link.click()

        window.URL.revokeObjectURL(url)
    } catch (err) {
        console.error("Error generating notes:", err);
      
    }
}