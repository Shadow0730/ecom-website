import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import Razorpay from "razorpay";
import Stripe from "stripe";
import razorpay from "razorpay";

const currency = "usd";
const deliveryCharges = 0;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
});


const placeOrder = async (req, res) => {
    try{
        const { userId, items, amount, address } = req.body;
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "cod",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData);
        await newOrder.save();
        await userModel.findByIdAndUpdate(userId, { cartData: {} });
        res.json({ success: true, message: 'Order placed successfully' });
    }
    catch(error){
        console.log(error);
        res.status(500).json({ success: false, message: 'Error placing order' });
    }
}
const placeOderStripe = async (req, res) => {
    try{
        const { userId, items, amount, address } = req.body;
        const { origin } = req.headers;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "stripe",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData);
        const line_items = items.map(item => ({
            price_data: {
                currency: currency,
                product_data: {
                    name: item.name,
                },
                unit_amount: Math.round(item.price * 100)
            },
            quantity: item.quantity
        }));
        line_items.push({
            price_data: {
                currency: currency,
                product_data: {
                    name: "Shipping Charges",
                }, 
                unit_amount: deliveryCharges * 100
            },
            quantity: 1
        });

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: line_items,
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            mode: 'payment'
        });
        if (!session.url) {
            throw new Error('Stripe did not return a checkout URL');
        }
        await newOrder.save();
        res.json({ success: true, session_url: session.url });
    }
    catch(error){
        console.error('Stripe checkout session creation failed:', error.message);
        res.status(500).json({ success: false, message: error.message });
    }
}
const verifyStripePayment = async (req, res) => {
    const { orderId, success, userId } = req.body;
    try {
        if (success=== "true") {
            await orderModel.findByIdAndUpdate(orderId ,{payment: true});
            await userModel.findByIdAndUpdate(userId, { cartData: {} });
            res.json({ success: true, message: 'Payment verified and order updated successfully' });
        }else {
            await orderModel.findByIdAndDelete(orderId);
            res.json({ success: false, message: 'Payment failed, order status updated' });
        }
    }
    catch (error) {
        console.error('Error verifying Stripe payment:', error);
        res.json({ success: false, message: error.message });
    }
}
const placeOrderRazorpay = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "razorpay",
            payment: false,
            date: Date.now()
        }
        const newOrder = new orderModel(orderData);
        await newOrder.save();
        const options = {
            amount: Math.round(amount * 100), // Amount in paise
            currency: "INR",
            receipt: newOrder._id.toString(),
        };
        await razorpayInstance.orders.create(options, (err, order) => {
            if (err) {
                console.log(error);
                return res.jason({ success: false, message: error });
            } else {
                res.json({ success: true, order });
            }
        });
    }
    catch(error){
        console.log( error);
        res.json({ success: false, message: error.message });
    }

}
const verifyRazorpayPayment = async (req, res) => {
    try{
        const { razorpay_order_id, userId } = req.body;
        const order = await razorpayInstance.orders.fetch(razorpay_order_id);
        if(order.status === 'paid'){
            await orderModel.findByIdAndUpdate(order.receipt, { payment: true });
            await userModel.findByIdAndUpdate(userId, { cartData: {} });
            res.json({ success: true, message: 'Payment verified and order updated successfully' });
        }else{
            res.json({ success: false, message: 'Payment not verified' });
        }
    }
    catch(error){
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}
const allOrders = async (req, res) => {
    try{
        const orders = await orderModel.find({});
        res.json({ success: true, orders });
    }
    catch(error){
        console.log(error);
        res.json({ success: false, message:error.message });
    }
}
const userOrders = async (req, res) => {
    try{
        const { userId } = req.body;
        const orders = await orderModel.find({ userId });
        res.json({ success: true, orders });
    }
    catch(error){
        console.log(error);
        res.json({ success: false, message:error.message });
    }
}
const updateStatus = async (req, res) => {
    try{
        const { orderId, status } = req.body;
        await orderModel.findByIdAndUpdate(orderId, { status });
        res.json({ success: true, message: 'Order status updated successfully' });
    }
    catch(error){
        console.log(error);
        res.json({ success: false, message:error.message });
    }
}

export { verifyRazorpayPayment, placeOrder, placeOderStripe, placeOrderRazorpay, allOrders, userOrders, updateStatus, verifyStripePayment };