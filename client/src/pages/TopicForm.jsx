import React, { useEffect, useState } from "react"
import { motion } from "motion/react"
import { generateNotes } from "../services/api"
import { jsxs } from "react/jsx-runtime"
import { useDispatch, useSelector } from "react-redux"
import { setCredits } from "../redux/userSlice"

function TopicForm({ setResult, setLoading, loading, setError }) {
    const [topic, setTopic] = useState("")
    const [classLevel, setClassLevel] = useState("")
    const [examType, setexamType] = useState("")
    const [revisionMode, setrevisionMode] = useState(false)
    const [includeDiagram, setIncludeDiagram] = useState(false)
    const [includeChart, setIncludeChart] = useState(false)
    const [progress, setProgress] = useState(0);
    const [progressText, setProgressText] = useState("")
    const dispatch = useDispatch()
    const user = useSelector((state) => state.user)
    useEffect(() => {
        if (!loading) {
            setProgress(0)
            setProgressText("")
            return
        }

        let value = 0;
        const interval = setInterval(() => {
            value += Math.random() * 8
            if (value >= 95) {
                value = 95;
                setProgressText("Almost done....")
                clearInterval(interval)
            } else if (value > 70) {
                setProgressText("Finalizing notes...")
            } else if (value > 40) {
                setProgressText("processing Content")
            }
            else {
                setProgressText("Generating notes...")
            }
            setProgress(Math.floor(value))
        }, 500);

        return () => clearInterval(interval)
    }, [loading])
    const handleSubmit = async (e) => {
        try {
            if (!topic) {
                setError("please Enter a topic")
                return;
            }
            setError("")
            setLoading(true)
            const res = await generateNotes({ topic, classLevel, examType, revisionMode, includeDiagram, includeChart })
            setResult(res.data)
            setLoading(false)
            setTopic("")
            setClassLevel("")
            setexamType("")
            setrevisionMode(false)
            setIncludeDiagram(false)
            setIncludeChart(false)
            dispatch(setCredits(res.remainingCredits))
          
        } catch (err) {
            setError("failed to generate notes.please try again later")
            setLoading(false)
        }
    }
    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl  bg-gradient-to-br from-black/90 via-black/80 to-black/90 backdrop-blur-2xl border border-white/10 shadow-[0_2px_10px_rgba(0,0,0,0.7)] p-8 space-y-6 text-white"
            >

                <input type="text" className="w-full px-4 py-2 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-white/30" placeholder="Enter topic eg:(web Development)"
                    onChange={(e) => { setTopic(e.target.value) }}
                    value={topic}
                />

                <input type="text" className="w-full px-4 py-2 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-white/30" placeholder="Enter class level eg:(Grade 10)"
                    onChange={(e) => { setClassLevel(e.target.value) }}
                    value={classLevel}

                />

                <input type="text" className="w-full px-4 py-2 rounded-xl bg-white/10 backdrop-blur-lg border border-white/20 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-white/30" placeholder="Enter exam type eg:(Midterm)"
                    onChange={(e) => { setexamType(e.target.value) }}
                    value={examType}
                />
                <div className="flex flex-col md:flex-row gap-6">
                    <Toogle label="Revision Mode" checked={revisionMode} onChange={() => setrevisionMode(!revisionMode)} />
                    <Toogle label="Include Diagram" checked={includeDiagram} onChange={() => setIncludeDiagram(!includeDiagram)} />
                    <Toogle label="Include Chart" checked={includeChart} onChange={() => setIncludeChart(!includeChart)} />
                </div>
                <motion.button
                    onClick={handleSubmit}
                    whileHover={!loading ? { scale: 1.01 } : {}}
                    whileTap={!loading ? { scale: 0.97 } : {}}
                    disabled={loading}
                    className={`w-full mt-4 py-3 rounded-xl font-semibold flex items-center justify-center gap-3 transition-colors ${loading ? "bg-gray-500 text-gray-600 cursor-not-allowed" : "bg-gradient-to-r from-green-400 to-gray-300 text-black shadow-[0_15px_35px_rgba(0,0,0,0.3)]"}`}>
                    {
                        loading ? "Generating..." : "Generate Notes"
                    }
                </motion.button>
                {
                    loading && <div className="mt-4 space-y-2">
                        <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                            <motion.div
                                className="h-full bg-gradient-to-r from-green-400 via-emerald-400 to-green-600"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                                transition={{ ease: "easeInOut", duration: 0.5 }}
                            />
                        </div>

                        <div className="flex justify-between text-xs text-gray-300">
                            <span>{progressText}</span>
                            <span>{progress}%</span>
                        </div>
                        <p className="text-sm text-gray-400 text-center">this is may take up to 2-5 min .please don't close the page</p>
                    </div>
                }
            </motion.div>



        </>)
}
function Toogle({ label, checked, onChange }) {
    return (
        <div className="flex items-center gap-4 cursor-pointer select-none" onClick={onChange}>
            <motion.div
                className="relative w-12 h-6 rounded-full border border-white/20 backdrop-blur-lg"
                animate={{ backgroundColor: checked ? "rgba(34, 197, 194, 0.5)" : "rgba(255, 255, 255, 0.1)" }}
                transition={{ duration: 0.25 }}>

                <motion.div
                    layout
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    className="absolute top-0.5 h-5 w-5 bg-white rounded-full shadow-[0_5px_15px_rgba(0,0,0,0.5)]"
                    style={{ left: checked ? "1.6rem" : "0.25rem" }}
                >
                </motion.div>


            </motion.div>
            <span className={`text-sm transition-colors ${checked ? "text-green-400" : "text-gray-400"}`}>{label}</span>

        </div>
    )
}

export default TopicForm