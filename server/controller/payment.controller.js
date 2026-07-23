import Stripe from "stripe"
import User from "../models/user.model.js"
import dotenv from "dotenv"

dotenv.config()
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
const CREDIT_MAP = {
    99: 50,
    149: 100,
    299: 250
} 

export const createCreditsOrder = async (req, res) => {
    try {
        const userId = req.userId
        const { amount } = req.body

        if (!CREDIT_MAP[amount]) {
            return res.status(400).json({
                message: "Invalid amount"
            })
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "payment",
            line_items: [
                {
                    price_data: {
                        currency: "inr",
                        product_data: {
                            name: `${CREDIT_MAP[amount]} Credits`,
                        },
                        unit_amount: amount*100, // ₹150
                    },
                    quantity: 1,
                },
            ],
            metadata: {
                userId,
                credits: CREDIT_MAP[amount]
            },
            success_url: `${process.env.CLIENT_URL}/payment-success`,
            cancel_url: `${process.env.CLIENT_URL}/payment-failed`,
        })
        res.status(200).json({
            url: session.url
        })
    } catch (err) {
        return res.status(500).json({
            message: "error in payment gateway"
        })
    }
}

export const stripeWebhook = async (req, res) => {
    const sign = req.headers["stripe-signature"]
    let event;

    try {
        event = stripe.webhooks.constructEvent(
            req.body,
            sign,
            process.env.STRIPE_WEBHOOK_SECRET
        )
    } catch (err) {
        ("Webhook Error:", err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }

    if (event.type === "checkout.session.completed") {
        try{
          const session = event.data.object

        const userId = session.metadata.userId
        const creditsToadd = Number(session.metadata.credits)
        if (!userId || !creditsToadd) {
            return res.status(400).json({
                message: "Invalid metaData"
            })
        }
        const user = await User.findByIdAndUpdate(userId, {
            $inc: { credits: creditsToadd },
            $set: { isCreditAvailable: true }
        }, { new: true })  
        }catch(err){
              console.log(err);
        }
    }

    res.json({
        received: true
    })
}