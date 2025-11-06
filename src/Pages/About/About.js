import React from "react";
import img1 from "../../../src/assets/images/about_us/person.jpg";
import img2 from "../../../src/assets/images/about_us/parts.jpg";
const About = () => {
  return (
    <div className="hero min-h-screen bg-base-200">
      <div className="hero-content flex-col lg:flex-row relative">
        <div className="hero-img w-1/2 relative">
            <img src={img1} className=" rounded-lg shadow-2xl w-4/5 " />
            <img src={img2} className=" rounded-lg shadow-2xl absolute w-3/4 left-32 top-48 border border-xl" />
        </div>
        <div className="w-1/2">
          <h1 className="text-5xl font-bold">Box Office News!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
          <button className="btn btn-primary">Get Started</button>
        </div>
      </div>
    </div>
  );
};

export default About;
