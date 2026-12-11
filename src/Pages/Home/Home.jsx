import BannerLeft from "../HomeElements/Banner/bannerLeft";
import img from "../../assets/new.jpeg";
import Categories from "../HomeElements/Categories/Categories";
import Coverage from "../HomeElements/Coverage/Coverage";
import Popular from "../HomeElements/Popular/Popular";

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
        <Categories></Categories>
        <Popular></Popular>
        <Coverage></Coverage>
      </div>

    </div>
  );
};

export default Home;