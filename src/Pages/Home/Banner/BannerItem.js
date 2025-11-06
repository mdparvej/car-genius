import React from 'react';

const BannerItem = ({slide}) => {
    const {image,prev,next,id} = slide;
    return (
        
            <div id={`slide${id}`} className="carousel-item relative w-full">
    <div className="carosel-img">
      <img src={image} className="w-full rounded-xl" />
    </div>
    <div className="absolute flex justify-end transform -translate-y-1/2 left-5 right-5 bottom-0">
      <a href={`#slide${prev}`} className="btn btn-circle mr-5">❮</a> 
      <a href={`#slide${next}`} className="btn btn-circle">❯</a>
    </div>
    <div className="absolute flex justify-end transform -translate-y-1/2 left-10  top-1/4">
      <h1 className='text-6xl font-bold text-white'>
        Afordable <br/>
        price for car <br/>
        Services
      </h1>
    </div>
    <div className="absolute flex justify-end w-1/2 transform -translate-y-1/2 left-10  top-1/2">
      <p className='text-white'>Lorem ipsum, dolor sit amet consectetur Lorem ipsum, dolor sit amet consectetur adipisicing elit dolor sit amet consectetur adipisicing elit.</p>
    </div>
    <div className="absolute flex justify-start w-1/2 transform -translate-y-1/2 left-10  top-3/4">
      <button className="btn btn-warning mr-5">Warning</button>
      <button className="btn btn-outline btn-warning">Warning</button>
    </div>
  </div> 
    );
};

export default BannerItem;