import React from "react";
import { Carousel } from "antd";
const contentStyle = {
  margin: 0,
  height: "500px",
  color: "#fff",
  lineHeight: "160px",
  textAlign: "center",
  background: "#364d79",
};
ImageCarousel = () => {
  const onChange = (currentSlide) => {
    console.log(currentSlide);
  };
  return (
    <Carousel
     autoplay={true}
     infinite={true} 
     arrow={true}
      afterChange={onChange}>
        autoplayspeed={1000}
      https://cars.ng/images/cars-ng/product_jaguar_f_type_2022_196219_1.png
      alt="ash car"
      className="h-[500px] object-cover"
      />
      <imag
    </Carousel>
c
  );
};
export default ImageCarousel;
