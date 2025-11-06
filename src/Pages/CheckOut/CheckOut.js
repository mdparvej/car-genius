import React, { useContext } from 'react';
import { useLoaderData } from 'react-router-dom';
import { AuthProviderContex } from '../../AuthProvider/AuthContex/AuthContex';

const CheckOut = () => {
    const {_id,title,price} = useLoaderData();
    const {user} = useContext(AuthProviderContex);

    const handlerPlaceOrder = (event) => {
        event.preventDefault();
        const form = event.target;
        const name = `${form.firstName.value} ${form.lastName.vlaue}`;
        const email = user?.email || 'unresistered';
        const phone = form.phone.value;
        //const message = form.message.value;

        const order = {
            service: _id,
            serviceName : title,
            price,
            customer : name,
            email,
            phone,
            //message
        }

        // if(phone.length > 10){
        //     alert('Phone Number Should be 10 Characters or Longer')
        // }
        // else{
            
        // }

        fetch('https://genius-car-server-sh8x.vercel.app//orders', {
                method : 'POST',
                headers : {
                    'content-type' : 'application/json'
                },
                body : JSON.stringify(order)
            })
            .then(res => res.json())
            .then(data => {
                console.log(data)
                if(data.acknowledged){
                    alert('Order Placed Successfully');
                    form.reset();
                }
            })
            .catch(err =>  console.error(err))

    }
    return (
        <form onSubmit={handlerPlaceOrder}>
            <h2 className='text-4xl'>You are About To Order: {title}</h2>
            <h4 className='text3xl'>Price :$ {price}</h4>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-4'>
            <input name="firstName" type="text" placeholder="First Name" className="input input-bordered w-full " />
            <input name="lastName" type="text" placeholder="Last Name" className="input input-bordered w-full " />
            <input name="phone" type="text" placeholder="Your Phone" className="input input-bordered w-full " />
            <input name="email" type="text" placeholder="Your Email" defaultValue ={user?.email} className="input input-bordered w-full " readOnly />
            </div>
            {/* <textarea name="message" className="textarea textarea-bordered h-24 w-full my-3" value="Bio" >Your Massage</textarea> */}
            <input type="submit" value="Enter Place Your Order" className='btn'/>
        </form>
        
    );
};

export default CheckOut;