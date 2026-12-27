import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useLoaderData } from "react-router";
// import cover from "../../../assets/coverage.jpeg"
import cover from "../../../assets/mapview.jpeg"
const Coverage = () => {
    const loaderData = useLoaderData();

    const CoverageArea = Array.isArray(loaderData)
        ? loaderData
        : loaderData?.data || [];

    const position = [23.71552, 90.39827];

    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="flex justify-center ">
                <h1 className="text-center font-bold text-4xl py-10 ">Visit our store</h1>
            </div>

            <div className="flex flex-col md:flex-row gap-4 items-stretch">
                {/* Image - 70% */}
                <div className="w-full md:w-[40%] hidden md:block">
                    <img
                        src={cover}
                        alt="Coverage area"
                        className="w-full h-auto object-contain rounded-xl"
                    />
                </div>

                {/* Map - 30% */}
                <div className="w-full md:w-[60%] h-[350px] md:h-auto">
                    <MapContainer
                        className="w-full h-full rounded-xl"
                        center={position}
                        zoom={13}
                        scrollWheelZoom={false}
                        style={{ height: "100%", width: "100%" }}
                    >
                        <TileLayer
                            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        {CoverageArea.map((center, index) => (
                            <Marker
                                key={center._id || index}
                                position={[center.latitude, center.longitude]}
                            >
                                <Popup>
                                    <strong>{center.district}</strong>
                                    <br />
                                    Service Area: {center.covered_area?.join(", ")}
                                    <br />

                                    <a
                                        href={`https://www.google.com/maps/dir/?api=1&destination=${center.latitude},${center.longitude}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-red-600 pt-3 font-bold"
                                    >
                                        Get Directions
                                    </a>
                                </Popup>
                            </Marker>
                        ))}
                    </MapContainer>
                </div>
            </div>

        </div>
    );
};

export default Coverage;