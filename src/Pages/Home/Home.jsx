import BannerLeft from "../HomeElements/Banner/bannerLeft";
import img from "../../assets/new.jpeg";
import Coverage from "../HomeElements/Coverage/Coverage";
import Popular from "../HomeElements/Popular/Popular";
import Dates from "../HomeElements/Dates/Dates";
import NewArrival from "../HomeElements/NewArrival/NewArrival";
import Spices from "../HomeElements/Spices/Spices";
import FeatureStrip from "../HomeElements/FeatureStrip/FeatureStrip";
import Feedback from "../HomeElements/Feedback/Feedback";

const Home = () => {
  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 my-5">
        <div className="lg:col-span-4">
          <BannerLeft />
        </div>

        <div className="hidden lg:block lg:col-span-2 h-[350px]">
          <img
            src={img}
            alt="Promotional banner"
            className="w-full h-full object-cover rounded-3xl"
          />
        </div>
      </div>
      {/* section */}
      <div className="">
        <NewArrival></NewArrival>
        <Popular></Popular>
        <Dates></Dates>
        <Spices></Spices>
        <FeatureStrip></FeatureStrip>
        <Feedback></Feedback>
        <Coverage></Coverage>
      </div>

    </div>
  );
};

export default Home;