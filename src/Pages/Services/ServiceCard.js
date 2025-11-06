import React from "react";
import { Link } from "react-router-dom";
const ServiceCard = ({services}) => {
    const{_id,img,price,title} = services;
    console.log(img);
  return (
    <div className="card w-96 bg-base-100 shadow-xl p-4 border-2 border-orange-800">
      <figure>
        <img
          src={img}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">
          {title}
          <div className="badge badge-secondary">NEW</div>
        </h2>
        <p className="text-2xl text-orange-700">$ {price}</p>
        <div className="card-actions justify-end">
          <Link to={`/checkout/${_id }`}>
          <div className="btn btn-primary ">Buy Now</div>
          </Link>
          
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;
