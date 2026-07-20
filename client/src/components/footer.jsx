import { motion } from "motion/react"
import logo from "../assets/logo.png"
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { setUserData } from "../redux/userSlice";
function Footer() {
    const navigate=useNavigate()
    const dispatch=useDispatch()
     const handleSignOut = async () => {
        try {
            await axios.get(`${import.meta.env.VITE_SERVER_URL}/auth/logout`, {
                withCredentials: true
            })
            dispatch(setUserData(null))
            navigate("/auth")
        } catch (err) {
            console.error("Error signing out:", err)
        }
    }
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="
          z-10 mx-6 mb-6 mt-24  rounded-2xl bg-gradient-to-br from-black/90 via-black to-black/90
        backdrop-blur-2xl  border border-white/10 px-8 py-8 shadow-[0_2px_10px_rgba(0,0,0,0.7)] text-white flex flex-col"
        >

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                <motion.div
                    whileHover={{ rotateX: 6, rotateY: -6 }}
                    className="flex flex-col gap-4 transform-gpu"
                    style={{ transformStyle: "preserve-3d" }}>
                    <div className="flex items-center gap-3 cursor-pointer" style={{ transform: "translateZ(30px)" }}>
                         <img src={logo} alt="" className="w-9 h-9 object-contain"/>
                         <span className="text-lg font-bold bg-gradient-to-br from-white via-gray-300 to-white bg-clip-text text-transparent"
                         style={{textShadow:"0 6px 18px rgba(0,0,0,0.4)"}}>ExamNotes <span className="text-gray-400">AI</span></span>

                    </div>
                    <p className="text-gray-400 text-sm">ExamNotes AI helps students create comprehensive study notes ,revision materials,diagrams,and printable PDF resources with the power of artificial intelligence.</p>
                </motion.div>

                <div className="text-center">
                    <h1 className="text-lg font-semibold text-whitemb-4">Quick Links</h1>
                    <ul className="space-y-2 text-sm">
                        <li className="text-gray-300 hover:text-white transition-colors hover:cursor-pointer" onClick={() => navigate("/notes")}>
                            Notes
                        </li>
                        <li className="text-gray-300 hover:text-white transition-colors hover:cursor-pointer" onClick={() => navigate("/history")}>
                            History
                        </li>
                        <li className="text-gray-300 hover:text-white transition-colors hover:cursor-pointer" onClick={() => navigate("/pricing")}>
                            Add credits
                        </li>
                    </ul>
                </div>


                <div className="text-center">
                    <h1 className="text-lg font-semibold text-whitemb-4">support & Account</h1>
                    <ul className="space-y-2 text-sm">
                        <li className="text-gray-300 hover:text-white transition-colors hover:cursor-pointer" onClick={() => navigate("/auth")}>
                            SignIn
                        </li>
                        <li className="text-red-600 hover:text-white transition-colors hover:cursor-pointer" onClick={handleSignOut}>
                            SignOut
                        </li>
                        <li className="text-gray-300 hover:text-white transition-colors hover:cursor-pointer">
                           support@examnotes.com
                        </li>
                    </ul>
                </div>
            </div>
           <div className="my-6 h-px bg-white/10"></div>
           <p className="text-center text-gray-400 text-sm">
               &copy; 2023 ExamNotes. All rights reserved.
           </p>
        </motion.div>
    )
}
export default Footer