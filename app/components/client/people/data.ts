import type { CoreValuesData, TogetherData } from "./types";

export const coreValuesData: CoreValuesData = {
  titleOne: "Our Core Values:",
  titleTwo: "Driving Legacy and Success\nThrough Our People",
  description:
    "From our beginnings as the Kuwait Oxygen and Acetylene Company, we have grown by trusting our people, evolving with a global mindset, and delivering excellence. Guided by responsibility, safety, transparency, and accountability, we foster sustainability and continuously strive for superior performance in every aspect of our business.",
  image: "/assets/images/people/people-banner.png",
};

export const togetherData: TogetherData = {
  titleOne: "Different",
  titleTwo: "Together",
  intro: "From our beginnings as the Kuwait Oxygen and Acetylene Company,\nwe have grown by trusting continuously strive for superior",
  description:
    "From our beginnings as the Kuwait Oxygen and Acetylene Company, we have grown by trusting our people, evolving with a global mindset, and delivering excellence. Guided by responsibility, safety, transparency, and accountability, we foster sustainability and continuously strive for superior performance in every aspect of our business.",
  images: [
    { src: "/assets/images/people/together/2.jpg", alt: "Gulf Cryo technician wearing a hard hat and face shield" },
    { src: "/assets/images/people/together/3.jpg", alt: "Technician connecting gas cylinders at a filling station" },
    { src: "/assets/images/people/together/4.jpg", alt: "Technician checking valves on Gulf Cryo cylinders" },
    { src: "/assets/images/people/together/5.jpg", alt: "Smiling Gulf Cryo employee in a hard hat" },
    { src: "/assets/images/people/together/6.jpg", alt: "Field team working on pipeline valves in the desert" },
    { src: "/assets/images/people/together/1.jpg", alt: "Gulf Cryo team members at the plant" },
  ],
  stats: [
    { value: 1000, suffix: "+", label: "Employees" },
    { value: 20, suffix: "+", label: "Expertise" },
    { value: 10, suffix: "+", label: "Nationality" },
    { value: 70, suffix: "+", label: "Years of Experience" },
  ],
};
