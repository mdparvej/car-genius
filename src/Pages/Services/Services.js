import React, { useEffect, useState } from "react";
import ServiceCard from "./ServiceCard";

const Services = () => {
  const [services, setServices] = useState([]);
  useEffect(() => {
    fetch("https://genius-car-server-sh8x.vercel.app/services")
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch(error => console.log(error))
  }, []);
  return (
    <div className="py-10 text-center">
      <div className="text-center">
        <p className="text-2xl font-bold text-oraget-600 ">Services</p>
        <h2 className="text-5xl font-semibold">Our Services Area</h2>
        <p className="py-5">
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Blanditiis,
          aliquid? Quas sint praesentium enim esse architecto ex, accusantium
          quis. Laboriosam corporis beatae exercitationem aspernatur quibusdam
          amet neque expedita maxime fugit?
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {
            services.map(services => <ServiceCard
                key={services._id}
                services={services}
            ></ServiceCard>)
        }
      </div>
      <button className="btn btn-outline btn-warning  my-5 mx-auto">More Service</button>
    </div>
  );
};

export default Services;
