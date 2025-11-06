import React, { useContext, useEffect, useState } from 'react';
import { AuthProviderContex } from '../AuthProvider/AuthContex/AuthContex';
import Ordersrow from './Ordersrow';

const Orders = () => {
    const {user} = useContext(AuthProviderContex);
     const [orders,setOrders] = useState([]);

     useEffect(() => {
        if(!user?.email) return; // wait for user
        fetch(`https://genius-car-server-sh8x.vercel.app/orders?email=${user.email}`,{
          headers : {
            authorization : `Bearer ${localStorage.getItem('genius-token')}`
          }
        })
        .then(res => {
          if(res.status === 401 || res.status === 403){
            // unauthorized - clear orders and optionally handle sign-out
            console.error('Unauthorized request for orders', res.status);
            return null;
          }
          return res.json();
        })
        .then(data => {
          // defensive: ensure we only set an array
          if(Array.isArray(data)){
            setOrders(data);
          } else if(data && Array.isArray(data.orders)){
            setOrders(data.orders);
          } else {
            console.warn('Unexpected orders response, expected array:', data);
            setOrders([]);
          }
        })
        .catch(err => {
          console.error('Failed to fetch orders:', err);
          setOrders([]);
        })
     },[user?.email])
     const handleDelete = id => {
      const proceed = window.confirm('Are you sure, you want ot cancel this order');
      if(proceed){
          fetch(`https://genius-car-server-sh8x.vercel.app/orders/${id}`,{
              method : 'DELETE',
              headers: {
                authorization: `Bearer ${localStorage.getItem('genius-token')}`
              }
          })
          .then(res => res.json())
          .then(data => {
              console.log(data);
              if(data.deletedCount > 0){
                  alert('deleted Successfully');
                  const remaining = orders.filter(odr => odr._id !== id);
                  setOrders(remaining);
              }
          })
      }
    }
    const handleStatusUpdate = id =>{
      fetch(`https://genius-car-server-sh8x.vercel.app/orders/${id}`,{
        method : 'PATCH',
        headers : {
          'content-type' : 'application/json',
          authorization: `Bearer ${localStorage.getItem('genius-token')}`
        },
        body : JSON.stringify({status : 'Approved'})
      })
      .then(res => res.json())
      .then(data => {
        console.log('data From patch',data)
        if(data.modifiedCount > 0){
          const remaining = orders.filter(odr => odr._id !==id );
          const approving = orders.find(odr => odr._id === id);
          approving.status = 'Approved';

          const newOrders = [...remaining,approving];
          setOrders(newOrders);
        }
      })
    }
  const ordersCount = Array.isArray(orders) ? orders.length : 0;

  return (
    <div>
      <h2 className="text-5xl">You have {ordersCount} </h2>
            <div className="overflow-x-auto">
  <table className="table">
    {/* head */}
    <thead>
      <tr>
        <th>
          <label>
            <input type="checkbox" className="checkbox" />
          </label>
        </th>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
        <th></th>
      </tr>
    </thead>
    <tbody>
        {
            Array.isArray(orders) && orders.map(order => (
              <Ordersrow
                key={order._id}
                order={order}
                handleDelete={handleDelete}
                handleStatusUpdate={handleStatusUpdate}
              />
            ))
        }
    </tbody>
    {/* foot */}
    <tfoot>
      <tr>
        <th></th>
        <th>Name</th>
        <th>Job</th>
        <th>Favorite Color</th>
        <th></th>
      </tr>
    </tfoot>
    
  </table>
</div>
        </div>
    );
};

export default Orders;