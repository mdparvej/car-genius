import React from 'react';
import Banner from './Banner/Banner';
import About from '../About/About';
import Services from '../Services/Services';
import Hotnumber from '../Hotnumber/Hotnumber';
import Products from '../Products/Products';
import TeamCrosel from '../TeamCarosel/TeamCrosel';
import Features from '../Features/Features';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <About></About>
            <Services></Services>
            <Hotnumber></Hotnumber>
            <Products></Products>
            <TeamCrosel></TeamCrosel>
            <Features></Features>
        </div>
    );
};

export default Home;