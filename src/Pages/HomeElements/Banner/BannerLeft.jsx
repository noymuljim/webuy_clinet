import img2 from "../../../assets/b1.jpeg";
import img1 from "../../../assets/b2.jpeg";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

const BannerLeft = () => {
  return (
    <Swiper
      modules={[Autoplay]}
      loop={true}
      speed={800}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
        reverseDirection: false,
      }}
      className="rounded-xl"
    >
      {[img1, img2].map((image, index) => (
        <SwiperSlide key={index}>
          <img
            src={image}
            alt={`Banner ${index + 1}`}
            className="w-full h-[350px] object-cover"
          />
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default BannerLeft;