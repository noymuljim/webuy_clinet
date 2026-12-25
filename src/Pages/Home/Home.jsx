import Coverage from "../HomeElements/Coverage/Coverage";
import Popular from "../HomeElements/Popular/Popular";
import Dates from "../HomeElements/Dates/Dates";
import NewArrival from "../HomeElements/NewArrival/NewArrival";
import Spices from "../HomeElements/Spices/Spices";
import FeatureStrip from "../HomeElements/FeatureStrip/FeatureStrip";
import Feedback from "../HomeElements/Feedback/Feedback";
import Banner from "../HomeElements/Banner/Banner";

const Home = () => {
  return (
   
      <div>
        <div>
          <Banner />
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