import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';

const Products = () => {
    const [product, setProduct] = useState([]);
    useEffect(() => {
        fetch('services.json')
        .then(res => res.json())
        .then(data => setProduct(data))
    },[])
    return (
        <div className='text-center'>
            <div className='mx-auto w-2/3'>
                <h1 className='text-red-700'>Popular Products</h1>
                <h1 className='text-5xl my-5'>Browse Our Products</h1>
                <p className='text-2xl my-5'>the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </p>
            </div>
            <div className='grid grid-cols-3 gap-6 justify-evenly'>
                {
                    product.map(pro => <ProductCard
                        key={pro._id}
                        product={pro}
                    >

                    </ProductCard>)
                }
            </div>
        </div>
    );
};

export default Products;