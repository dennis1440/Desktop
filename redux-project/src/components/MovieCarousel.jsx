import React from "react";
import { Carousel } from "antd";
const contentStyle = {
  margin: 0,
  height: "160px",
  color: "#fff",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
};
const MovieCarousel = () => {
  const onChange = (currentSlide) => {
    console.log(currentSlide);
  };
  return (
    <Carousel autoplay autoplaySpeed={1000} afterChange={onChange}>
      <img
        className="h-[800px] object-center object-cover"
        src="https://images.bauerhosting.com/legacy/media/6218/d333/2bc7/187b/e60e/2860/peaky-blinders-main.jpg?ar=16%3A9&fit=crop&crop=top&auto=format&w=1440&q=80"
        alt=""
      />

      <img
        src="https://ntvb.tmsimg.com/assets/p14264042_b_h8_aj.jpg?w=960&h=540"
        className="h-[800px] object-center object-cover"
        alt=""
      />

      <img
        src="https://images.bauerhosting.com/legacy/empire-tmdb/tv/2288/images/tVCmhoIAHMCIzNmzSBvSDja4wOY.jpg?ar=16%3A9&fit=crop&crop=top&auto=format&w=1440&q=80"
        alt=""
        className="h-[800px] object-center object-cover"
      />

      <img
        src="https://wildcat.arizona.edu/wp-content/uploads/2015/09/352a59f9-33e7-4cd0-a75e-dc3063388287.sized-1000x1000-1.jpg"
        alt=""
        className="h-[800px] object-center object-cover"
      />
    </Carousel>
  );
};
export default MovieCarousel;
