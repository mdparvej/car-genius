import React, { useEffect } from 'react';
const Product = () => {
    const user = [
        {
            id : 4,
            name : 'parvejff',
            img : 'https://i.ibb.co/gRXG46X/1675347895999.jpg'
        },
        {
            id : 5,
            name : 'abubakarff',
            img : 'https://i.ibb.co/SRPMR4C/1675347895973.jpg'
        },
        {
            id : 6,
            name : 'sanjidaff',
            img : 'https://i.ibb.co/tMws4D2/1675347895939.jpg'
        }
    
    ]
    return (
        
        <div>
            <h1>this is header section</h1>
            {
                useEffect(()=> {
                    fetch('https://genius-car-server-sh8x.vercel.app/product', {
                        method : "POST",
                        headers : {
                            'Content-Type' : 'application/json'
                        },
                        body : JSON.stringify(user)
                    })
                    .then(res => res.json())
                    .then(data => console.log(data))
                    .catch(err => console.error(err))
                })
            }
            
        </div>
    );
};

export default Product;