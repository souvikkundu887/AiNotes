import React, { useState } from "react";
import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import TopicForm from "./TopicForm";
import SideBar from "../components/sidebar";
import FinalResult from "../components/FinalResult";
function Notes() {
    const navigate = useNavigate();
    const { userData } = useSelector((state) => state.user)
    const credits = userData?.credits || 0
    const [result, setResult] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")
   
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 px-6 py-8">
            <motion.header
                initial={{ opacity: 0, y: -15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-10 rounded-2xl bg-black/80 backdrop-blur-2xl border border-white/10 px-8 py-6 shadow-[0_2px_10px_rgba(0,0,0,0.7)] items-start flex md:items-center justify-between gap-4 flex-col md:flex-row">


                <div className="hover:cursor-pointer" onClick={() => { navigate("/") }}>
                    <h1 className="text-2xl font-bold text-center bg-linear-to-r from-white via-gray-300 to-white bg-clip-text text-transparent">
                        ExamNotes AI
                        <p className="text-sm text-center text-gray-300 mt-2">
                            Your AI-powered study assistant
                        </p>
                    </h1>
                </div>

                <div className="flex items-center gap-4 flex-wrap">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm hover:cursor-pointer" onClick={() => navigate("/pricing")}>
                        <span className="text-xl">💠</span>
                        <span>{credits}</span>

                        <motion.span
                            whileHover={{ scale: 1.07 }}
                            whileTap={{ scale: 0.97 }}
                            className="ml-2 h-5 w-5 flex justify-center items-center rounded-full bg-white text-black text-xs font-bold">
                            ➕
                        </motion.span>

                    </button>
                    <button
                        onClick={() => navigate("/history")}
                        className="px-4 py-3 rounded-full hover:cursor-pointer text-sm font-medium bg-white/10 border border-white/20 text-white hover:bg-white/20 transition flex items-center gap-2">
                        📚 Your Notes
                    </button>
                </div>
            </motion.header>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-12"
            >
                <TopicForm setResult={setResult} setLoading={setLoading} loading={loading} setError={setError} />
            </motion.div>
            {
                loading &&(
                    <motion.div
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    className="text-center text-black font-medium mb-6"
                    transition={{repeat:Infinity ,duration:1.2}}>
                    Generating your notes...
                    </motion.div>
                )
            }

            {
                error && (
                   <div className="mb-6 text-center text-red-600 font-medium">
                    {error}
                   </div>

                )
            }

            {/* {result && (
                <motion.div whileHover={{ scale: 1.01 }}
                    className="h-64 rounded-2xl flex flex-col items-center justify-center bg-white/60 backdrop-blur-lg border border-dashed border-gray-300 text-gray-500 shadow-inner">
                    <span className="text-4xl mb-4">📘</span>
                    <p className="text-lg">Your generated notes will appear here</p>
                </motion.div>
            )} */}

            {result && (<motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{duration:0.4}}
                className="flex flex-col lg:grid lg:grid-cols-4 gap-6">


                    <div className="lg:col-span-1">
                        <SideBar result={result}/>
                    </div>


                    <div className="lg:col-span-3 rounded-2xl bg-white shadow-[0_15px_40px_]rgba(0,0,0,0.15) p-6">
                        <FinalResult result={result}/>
                    </div>

            </motion.div>)}
        </div>
    )
}
export default Notes