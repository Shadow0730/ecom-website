import React from 'react'
import { useContext, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';
import { backendUrl, currency } from '../App';
import { assets } from '../assets/assets';

const Orders = ({token}) => {
  const [orders, setOrders] = useState([]);
  const loadOrders = async () => {
    if (!token) {
      return null;
    }try {
      const response = await axios.post(backendUrl + '/api/order/list', {}, { headers: { token } });
      if (response.data.success) {
        setOrders(response.data.orders);
      }else {
        toast.error(response.data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  const updateOrderStatus = async (event, orderId) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/status', { orderId, status: event.target.value }, { headers: { token } });
      if (response.data.success) {
        await loadOrders(); // Refresh the orders after updating the status
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error(error.response?.data?.message || error.message);
    }
  }
  useEffect(() => {
    loadOrders();
  },[token])
  return (
    <div>
      <h3>Order Page</h3>
      <div>
        {
          orders.map((order, index) => (
            <div className="grid grid-cols-1 sm:grid-cols-[0.5fr_2fr_1fr] lg:grid-cols-[0.5fr_2fr_1fr_1fr_1fr] gap-3 items-start border-2 border-gray-200 p-5 md:p-8 my-3 md:my-4 text-xs sm:text-sm text-gray-700" key={index}>
              <img src={assets.parcel_icon} alt="Parcel Icon" />
              <div>
                <div>
                  {(order.items || []).map((item, index) => {
                    if(index === order.items.length-1) {
                      return <p key={index}>{item.name} X {item.quantity} <span> {item.size}</span></p>;
                    }
                    return <p key={index}>{item.name} X {item.quantity} <span> {item.size}</span>,</p>;
                  })}
                </div>
                <p>{(order.address?.firstName || "") + " " + (order.address?.lastName || "")}</p>
                <div>
                  <p>{order.address?.street}</p>
                  <p>{[order.address?.city, order.address?.state, order.address?.country, order.address?.zipCode].filter(Boolean).join(", ")}</p>
                </div>
                <p>{order.address?.phone}</p>
              </div>
              <div>
                <p>Items : {order.items?.length || 0}</p>
                <p>Method: {order.paymentMethod}</p>
                <p>Payment Status: {order.payment ? "Paid" : "Pending"}</p>
                <p>Order Date: {new Date(order.date).toLocaleString()}</p>
              </div>
              <p>{currency}{order.amount}</p>
              <select value={order.status} onChange={(event) => updateOrderStatus(event, order._id)} className="border-2 border-gray-300 rounded-md p-1">
                <option value="Order placed" >Order placed</option>
                <option value="Packing" >Packing</option>
                <option value="shipped" >Shipped</option>
                <option value="out for delivery" >Out for delivery</option>
                <option value="delivered" >Delivered</option>
              </select>
            </div>
          ))
        }
      </div>
      
    </div>
  )
}

export default Orders
    