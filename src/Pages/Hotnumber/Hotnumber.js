import React from 'react';
import img from '../../../src/assets/icons/group.svg';
const Hotnumber = () => {
    return (
        <div className='flex justify-around py-20 bg-black text-white my-20 rounded-lg'>
            <div className='flex'>
                <img src={img} alt="" className='mr-3'/>
                <div>
                    <p>We are open monday-friday</p>
                    <h1 className='text-3xl'>7:00 am - 9:00 pm</h1>
                </div>
            </div>
            <div className='flex'>
                <img src={img} alt="" className='mr-3' />
                <div>
                    <p>We are open monday-friday</p>
                    <h1 className='text-3xl'>7:00 am - 9:00 pm</h1>
                </div>
            </div>
            <div className='flex'>
                <img src={img} alt="" className='mr-3'/>
                <div>
                    <p>We are open monday-friday</p>
                    <h1 className='text-3xl'>7:00 am - 9:00 pm</h1>
                </div>
            </div>
        </div>
    );
};

export default Hotnumber;