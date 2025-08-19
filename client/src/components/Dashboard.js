// components/Dashboard.js
import React from "react";
import Navbar from "./Navbar";
import "../styles/Dashboard.css";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <Navbar />
      <div className="dashboard-content">
        <Carousel showThumbs={false} autoPlay infiniteLoop className="dashboard-carousel">
          <div>
            <img src="https://mercury.akamaized.net/i/6fc7f212ce7c91b620581c19f5ff377b_249606_0.jpg" alt="medicine1" />
          </div>
          <div>
            <img src="https://mercury.akamaized.net/i/9eac48bdaa0ea7b464c36adbf5b77758_323030_0.jpg" alt="medicine2" />
          </div>
           <div>
            <img
              src="https://www.netmeds.com/images/cms/aw_rbslider/slides/1707113248_1000x200.jpg"
              alt="healthcare"
            />
          </div>
          <div>
            <img
              src="https://onemg.gumlet.io/2025-07%2F1752237576_Monsoon_960x200.png?w=1014&h=250&format=auto"
              alt="doctor"
            />
          </div>
        </Carousel>
      </div>
    </div>
  );
}

export default Dashboard;
