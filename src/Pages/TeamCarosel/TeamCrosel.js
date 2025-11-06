import React from 'react';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import img1 from '../../../src/assets/images/team/1.jpg';
import img2 from '../../../src/assets/images/team/2.jpg';
import img3 from '../../../src/assets/images/team/3.jpg';
const TeamCrosel = () => {
    const responsive = {
        superLargeDesktop: {
          // the naming can be any, depends on you.
          breakpoint: { max: 4000, min: 3000 },
          items: 5
        },
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 3
        },
        tablet: {
          breakpoint: { max: 1024, min: 464 },
          items: 2
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1
        }
      };
    return (
        <Carousel responsive={responsive}>
            <div className='m-3 p-3 border-2 border-black text-center rounded-lg'>
                <img src={img1} alt="" srcSet="" className='w-full'/>
                <h1>Car Engine Plug</h1>
                <p>Engine Expert</p>
                <div>
                    <i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i>
                </div>
            </div>
            <div className='m-3 p-3 border-2 border-black text-center rounded-lg'>
                <img src={img2} alt="" srcSet="" className='w-full'/>
                <h1>Car Engine Plug</h1>
                <p>Engine Expert</p>
                <div>
                    <i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i>
                </div>
            </div>
            <div className='m-3 p-3 border-2 border-black text-center rounded-lg'>
                <img src={img3} alt="" srcSet="" className='w-full'/>
                <h1>Car Engine Plug</h1>
                <p>Engine Expert</p>
                <div>
                    <i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i>
                </div>
            </div>
            <div className='m-3 p-3 border-2 border-black text-center rounded-lg'>
                <img src={img1} alt="" srcSet="" className='w-full'/>
                <h1>Car Engine Plug</h1>
                <p>Engine Expert</p>
                <div>
                    <i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i>
                </div>
            </div>
            <div className='m-3 p-3 border-2 border-black text-center rounded-lg'>
                <img src={img2} alt="" srcSet="" className='w-full'/>
                <h1>Car Engine Plug</h1>
                <p>Engine Expert</p>
                <div>
                    <i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i><i className="fa-brands fa-facebook mr-2"></i>
                </div>
            </div>
        </Carousel>
    );
};

export default TeamCrosel;