import GetInTouch from "./sections/GetInTouch";
import Locations from "./sections/Locations";
import { contactData, locationsData } from "./data";

const Index = () => {
  return (
    <>
      <GetInTouch data={contactData} />
      <Locations data={locationsData} />
    </>
  );
};

export default Index;
