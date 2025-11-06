import React from 'react';

const ProductCard = ({product}) => {
    const {img,title} = product;
    return (
       <div className="text-center">
             <div className="card w-96 bg-base-100 shadow-xl">
            <figure><img src={img} alt="Shoes" /></figure>
            <div className="card-body w-full">
                <div className='felx'>
                <i class="fa-solid fa-star text-yellow-500"></i><i class="fa-solid fa-star  text-yellow-500"></i>
                <i class="fa-solid fa-star  text-yellow-500"></i><i class="fa-solid fa-star"></i>
                </div>
                <p className='text-center'>{title}</p>
                <div className="card-actions mx-auto">
                    <h2 className=' text-red-700'>$20.00</h2>
                </div>
            </div>
            </div>
       </div>
    );
};

export default ProductCard;