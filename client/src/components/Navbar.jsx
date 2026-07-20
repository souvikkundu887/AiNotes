import { AnimatePresence, motion } from "motion/react"
import logo from "../assets/logo.png"
import { useDispatch, useSelector } from "react-redux"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { setUserData } from "../redux/userSlice";
import axios from "axios"
function Navbar() {

    const { userData } = useSelector((state) => state.user)
    const credits = userData?.credits || 0
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [showCredits, setShowCredits] = useState(false)
    const [showProfile, setShowProfile] = useState(false)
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

            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5 }}
            className="relative z-20 mx-6 mt-6 rounded-2xl bg-gradient-to-br from-black/90 via-black to-black/90
        backdrop-blur-2xl border border-white/10 px-8 py-6 shadow-[0_2px_10px_rgba(0,0,0,0.7)] flex items-center justify-between">

            <div className="flex items-center gap-3">
                <img src={logo} alt="Logo" className="w-9 h-9 ">
                </img>

                <span className="text-lg hidden md:block font-semibold text-white">
                    ExamNotes <span className="text-gray-500"> AI</span>
                </span>
            </div>


            <div className="flex items-center gap-6 relative">
                <div className="relative">
                    <motion.div
                        onClick={() => {
                            setShowCredits(!showCredits)
                            setShowProfile(false)
                        }
                        }
                        whileHover={{ scale: 1.07 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm shadow-md cursor-pointer px-2">
                        <span className="text-xl">💠</span>
                        <span>{credits}</span>

                        <motion.span
                            whileHover={{ scale: 1.07 }}
                            whileTap={{ scale: 0.97 }}
                            className="ml-2 h-5 w-5 flex justify-center items-center rounded-full bg-white text-black text-xs font-bold">
                            ➕
                        </motion.span>

                    </motion.div>

                    {showCredits &&

                        <AnimatePresence>
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 10, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className="absolute right-[-50px] mt-4 w-64 rounded-2xl bg-black/90 backdrop-blur-2xl border border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.7)] p-4 text-white"
                            >
                                <h4 className="font-semibold mb-2">
                                    Buy credits
                                </h4>
                                <p className="mb-2">use your credits to generate more AI notes,diagrams,PDFs.</p>
                                <button onClick={() => { setShowCredits(false); navigate("/pricing") }} className="w-full py-2 rounded-lg bg-gradient-to-br from-white to-gray-200 text-black font-semibold hover:opacity-90 ">
                                    Buy more credits
                                </button>
                            </motion.div>
                        </AnimatePresence>
                    }
                </div>


                <div className="relative">
                    <motion.div
                        onClick={() => {
                            setShowProfile(!showProfile)
                            setShowCredits(false)
                        }
                        }
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.97 }}
                        className="flex items-center justify-center gap-2 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm shadow-md cursor-pointer px-4">
                        <span className="text-lg">{userData.name.slice(0, 1).toUpperCase()}</span>


                    </motion.div>
                    {showProfile &&

                        <AnimatePresence>
                            <motion.div
                                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                animate={{ opacity: 1, y: 10, scale: 1 }}
                                transition={{ duration: 0.5 }}
                                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                className="absolute right-0 mt-4 w-52 rounded-2xl bg-black/90 backdrop-blur-2xl border border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.7)] p-4 text-white"
                            >

                                <MenuItem text="History" onClick={() => {
                                    setShowProfile(false)
                                    navigate("/history")
                                }} />
                                <div className="h-px bg-white/10 mx-3"></div>
                                <MenuItem text="sign Out" onClick={() => {
                                    handleSignOut()
                                    setShowProfile(false)
                                }} red />

                            </motion.div>
                        </AnimatePresence>
                    }

                </div>
            </div>
        </motion.div >
    )
}

function MenuItem({ onClick, text, red }) {
    return (
        <div
            onClick={onClick}
            className={` hover:cursor-pointer w-full py-2 text-left rounded-lg px-5 text-sm transition-colors ${red ? "text-red-500 hover:bg-red-500/10" : "text-gray-200 hover:bg-white/10"}`} >
            {text}
        </div>
    )
}
export default Navbar