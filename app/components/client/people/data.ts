import type { CoreValuesData, FamilyData, StoriesData, TogetherData } from "./types";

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

export const storiesData: StoriesData = {
  titleOne: "Meet the People",
  titleTwo: "Behind Our Impact",
  description: "Stories from our teams across Gulf Cryo",
  background: "/assets/images/people/impact/background.jpg",
  items: [
    {
      name: "Ahmed Al-Fahd",
      role: "Chief Technical & Safety Officer (CTSO)",
      quote: "Working at Gulf Cryo has been a great experience. The company invests heavily in safety, training, and new technologies.",
      image: "/assets/images/people/impact/1.jpg",
      shade: [42.23, 103.39],
    },
    {
      name: "Fahad Bin Tariq",
      role: "VP of Carbon & Hydrogen Solutions",
      quote: "Gulf Cryo provides a stable work environment and exposure to the industrial gas sector, which is very valuable.",
      image: "/assets/images/people/impact/2.jpg",
    },
    {
      name: "Khalid Al-Majid",
      role: "Chief Executive Officer (CEO)",
      quote: "The company is well-known in the industry and offers a strong brand to work under, but internal communication between departments could be improved.",
      image: "/assets/images/people/impact/3.jpg",
    },
    {
      name: "Khalid Al-Mansour",
      role: "Operations Manager",
      quote: "Every day brings a new challenge, and the team always comes together to deliver for our customers safely and on time.",
      image: "/assets/images/people/impact/4.jpg",
    },
  ],
};

export const familyData: FamilyData = {
  titleOne: "Beyond Work:",
  titleTwo: "We Are a Family",
  description: "From innovation labs to community initiatives,\nour people make every step meaningful",
  videoLabel: "Watch Video",
  video: "",
  images: [
    { src: "/assets/images/people/beyond-work/1.jpg", alt: "Engineer checking equipment on a tablet beside a pump" },
    { src: "/assets/images/people/beyond-work/2.jpg", alt: "Technician selecting tools from a workshop rack" },
    { src: "/assets/images/people/beyond-work/3.jpg", alt: "Two engineers inspecting plant pipework" },
    { src: "/assets/images/people/beyond-work/4.jpg", alt: "Engineer reviewing plans in front of a refinery" },
    { src: "/assets/images/people/beyond-work/5.jpg", alt: "Smiling engineer in safety glasses and hard hat" },
    { src: "/assets/images/people/beyond-work/6.jpg", alt: "Technician giving a thumbs up beside machinery" },
    { src: "/assets/images/people/beyond-work/7.jpg", alt: "Engineer using a tablet at a refinery at dusk" },
  ],
};
