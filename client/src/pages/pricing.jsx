import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import axios from "axios";
function Pricing() {
    const navigate = useNavigate()
    const [selectedPrice, setselectedPrice] = useState(null)
    const [paying, setpaying] = useState(false)
    const [payingamount, setPayingAmount] = useState(null)

    const handlePaying = async (amount) => {
        try {
            setPayingAmount(amount)
            setpaying(true)
            const res = await axios.post(`${import.meta.env.VITE_SERVER_URL}/credit/order`, { amount }, {
                withCredentials: true
            })
            if(res.data.url)
            {
                window.location.href=res.data.url
            }
            setpaying(false)
        } catch (err) {
            (err)
            setpaying(false)
        }
    }
    return (
        <div className="min-h-screen bg-gray-100 px-6 py-10 relative">
            <h1 className="text-xl font-bold"> Pricing</h1>
            <button onClick={() => { navigate("/") }} className="flex items-center gap-2 text-gray-600 hover:text-black">
                ⬅️Back
            </button>

            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-10">
                <h1 className="text-3xl font-bold">
                    Buy Credits
                </h1>

                <p className="text-gray-600 mt-2">
                    choose a plan that fits your study needs
                </p>

                <div className="max-w-5xl mx-auto grid grid-cols-1 mt-4 md:grid-cols-3 gap-6">
                    <Pricingcard onBuy={handlePaying}
                        title="Starter" price="₹99" amount={99} credits="50 Credits"
                        descripton="Perfect for quick revisions" features={
                            [
                                "Generate AI notes",
                                "Exam-focused answers",
                                "Diagram & Charts support",
                                "Fast generation"
                            ]
                        }
                        selectedPrice={selectedPrice}
                        setSelectedprice={setselectedPrice}
                        paying={paying}
                        payingamount={payingamount}
                    />

                    <Pricingcard
                        popular="true"
                        onBuy={handlePaying}
                        title="Popular" price="₹149" amount={149} credits="100 Credits"
                        descripton="For Full Exam Preparation" features={
                            [
                                "Generate AI notes",
                                "Unlimited Revisions",
                                "Diagram & Charts support",
                                "Maximaum Credit values",

                            ]
                        }
                        selectedPrice={selectedPrice}
                        setSelectedprice={setselectedPrice}
                        paying={paying}
                        payingamount={payingamount}
                    />

                    <Pricingcard

                        onBuy={handlePaying}
                        title="Pro Learner"
                        price="₹299"
                        amount={299}
                        credits="250 Credits"
                        descripton="For Serious Learners & Advanced Preparation"
                        features={[
                            "Generate AI notes",
                            "Unlimited Revisions",
                            "Advanced Diagrams & Charts",
                            "High Credit Limits",
                            "Priority Processing",
                            "Faster Response Time",
                            "Early Access to New Features"
                        ]}
                        selectedPrice={selectedPrice}
                        setSelectedprice={setselectedPrice}
                        paying={paying}
                        payingamount={payingamount}
                    />
                </div>

            </motion.div>
        </div>
    )
}

function Pricingcard({
    title, price, amount, descripton, credits, features, popular, selectedPrice, setSelectedprice, onBuy, paying, payingamount
}) {

    const isSelected = selectedPrice === amount
    const isPayingThisCard = paying && payingamount === amount
    (isSelected)
    
    return <>
        <motion.div
            onClick={() => setSelectedprice(amount)}
            whileHover={{ y: -4 }}
            className={`relative cursor-pointer rounded-2xl p-6 bg-white border transition ${isSelected ? "border-black" : popular ? "border-indigo-500" : "border-gray-200"}`}>
            {popular && !isSelected && <span className="absolute top-4 right-4 text-xs px-3 py-1 rounded-2xl bg-indigo-600 text-white">popular</span>}

            {
                isSelected && <span className="absolute top-4 right-4 text-xs px-2 py-1 rounded-2xl bg-black text-white">Selected</span>

            }

            <h2 className="text-xl font-semibold">
                {title}
            </h2>

            <p className="text-sm text-gray-500 mt-1">
                {
                    descripton
                }
            </p>

            <div className="mt-4">
                <p className="text-3xl font-bold">
                    {price}
                </p>
                <p className="text-xs font-bold text-indigo-600">
                    {credits}
                </p>
            </div>

            <button
                onClick={(e) => {
                    e.stopPropagation()
                    onBuy(amount)
                }}
                disabled={isPayingThisCard} className={`w-full mt-5 py-2 rounded-lg font-medium transition ${isPayingThisCard ? "bg-gray-300 cursor-not-allowed" : isSelected ? "bg-black text-white" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}>
                {
                    isPayingThisCard ? "Redirecting...." : "Buy Now"
                }
            </button>

            <ul className="mt-5 space-y-2 text-sm text-gray-600">
                {
                    features.map((f, i) => (
                        <li key={i} className="flex gap-2">
                            <span className="text-green-700 font-semibold">
                                • {f}
                            </span>
                        </li>
                    ))
                }
            </ul>
        </motion.div>


    </>
}
export default Pricing