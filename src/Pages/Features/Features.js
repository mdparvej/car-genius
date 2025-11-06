import React from 'react';
import img1 from '../../../src/assets/icons/check.svg';
const Features = () => {
    return (
        <div className='text-center my-4'>
            <h1 className='text-2xl text-red-700'>Core Features</h1>
            <h1 className='text-4xl'>Why Choose Us</h1>
            <p className='my-4'>the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable. </p>
            <div className='flex justify-around'>
                <div className='p-4 hover:bg-red-700 hover:text-white rounded-lg border border-gray-600'>
                    <img src={img1} alt="" className='text-center w-1/2 mx-auto'/>
                    <h1 className='text-center'>Expert Team</h1>
                </div>
                <div className='p-4 hover:bg-red-700 hover:text-white rounded-lg border border-gray-600'>
                    <img src={img1} alt="" className='text-center w-1/2 mx-auto'/>
                    <h1 className='text-center'>Expert Team</h1>
                </div>
                <div className='p-4 hover:bg-red-700 hover:text-white rounded-lg border border-gray-600'>
                    <img src={img1} alt="" className='text-center w-1/2 mx-auto'/>
                    <h1 className='text-center'>Expert Team</h1>
                </div>
                <div className='p-4 hover:bg-red-700 hover:text-white rounded-lg border border-gray-600'>
                    <img src={img1} alt="" className='text-center w-1/2 mx-auto'/>
                    <h1 className='text-center'>Expert Team</h1>
                </div>
                <div className='p-4 hover:bg-red-700 hover:text-white rounded-lg border border-gray-600'>
                    <img src={img1} alt="" className='text-center w-1/2 mx-auto'/>
                    <h1 className='text-center'>Expert Team</h1>
                </div>
                <div className='p-4 hover:bg-red-700 hover:text-white rounded-lg border border-gray-600'>
                    <img src={img1} alt="" className='text-center w-1/2 mx-auto'/>
                    <h1 className='text-center'>Expert Team</h1>
                </div>
                <div className='p-4 hover:bg-red-700 hover:text-white rounded-lg border border-gray-600'>
                    <img src={img1} alt="" className='text-center w-1/2 mx-auto'/>
                    <h1 className='text-center'>Expert Team</h1>
                </div>
                
            </div>
        </div>
    );
};

export default Features;