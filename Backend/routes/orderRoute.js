import express from 'express';
import {verifyRazorpayPayment, placeOrder, userOrders, placeOderStripe, placeOrderRazorpay, allOrders, verifyStripePayment, updateStatus} from '../controlers/orderController.js';
import authUser from '../middleware/auth.js';
import adminAuth from '../middleware/adminAuth.js';

const orderRouter = express.Router();

orderRouter.post('/place', authUser, placeOrder);
orderRouter.post('/stripe', authUser, placeOderStripe);
orderRouter.post('/razorpay', authUser, placeOrderRazorpay);
orderRouter.post('/list', adminAuth, allOrders);
orderRouter.post('/userorders', authUser, userOrders);
orderRouter.post('/status', adminAuth, updateStatus);

orderRouter.post('/verifyStripe', authUser, verifyStripePayment);
orderRouter.post('/verifyRazorpay', authUser, verifyRazorpayPayment);

export default orderRouter;