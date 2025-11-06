import React, { useEffect, useState } from 'react';

const Ordersrow = ({order,handleDelete,handleStatusUpdate}) => {
    const {_id,serviceName,price,email,customer,phone,service,status} =order;
    const [orderService,setOrderService] = useState({});
    useEffect(() => {
        fetch(`https://genius-car-server-sh8x.vercel.app/services/${service}`)
        .then(res => res.json())
        .then(data => setOrderService(data))
    },[service]);

    
    return (
        <tr>
        <th>
          <label>
            <button className='btn btn-ghost' onClick={() => handleDelete(_id)}>X</button>
          </label>
        </th>
        <td>
          <div className="flex items-center space-x-3">
            <div className="avatar">
              <div className="mask mask-squircle w-20 h-20">
                {
                    orderService?.img &&
                    <img src={orderService.img} alt="Avatar Tailwind CSS Component" />
                }
                
              </div>
            </div>
            <div>
              <div className="font-bold">{customer}</div>
              <div className="text-sm opacity-50">{phone}</div>
            </div>
          </div>
        </td>
        <td>
          {serviceName}
          <br/>
          <span className="badge badge-ghost badge-sm">{email}</span>
        </td>
        <td>${price}</td>
        <th>
          <button 
          onClick={() => handleStatusUpdate(_id)}
          className="btn btn-ghost btn-xs">{status ? status : 'PENDING'}</button>
        </th>
      </tr>

    );
};

export default Ordersrow;