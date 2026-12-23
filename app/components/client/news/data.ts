import type { NewsData, NewsDetail } from "@/app/components/common/news/types";

export const newsData: NewsData = {
  titleOne: "News",
  description:
    "They are responsible for Gulf Cryo's overall day-to-day management supervising in particular change projects and the development of activities.",
  items: [
    {
      slug: "hydrogen-innovation",
      category: "Oil & Gas",
      date: "May 10, 2025",
      title: "Hydrogen Innovation",
      excerpt: "A dual-fuel industrial truck hits a key milestone, showcasing hydrogen's growing role in clean mobility.",
      image: "/assets/images/news/industry-smoke.jpg",
    },
    {
      slug: "carbon-capture-boost",
      category: "Healthcare",
      date: "May 10, 2025",
      title: "Carbon Capture Boost",
      excerpt: "Gulf Cryo to triple CO<sub>2</sub> capture with two new plants, accelerating regional sustainability efforts.",
      image: "/assets/images/news/smokestacks-sunset.jpg",
    },
    {
      slug: "people-power",
      category: "Sustainability",
      date: "May 10, 2025",
      title: "People Power",
      excerpt: "Celebrating the 1,200+ professionals driving Gulf Cryo's innovation and growth across 10 countries.",
      image: "/assets/images/news/industrial-site.jpg",
    },
    {
      slug: "offshore-carbon-capture",
      category: "Oil & Gas",
      date: "May 10, 2025",
      title: "Carbon Capture Boost",
      excerpt: "Gulf Cryo to triple CO<sub>2</sub> capture with two new plants, accelerating regional sustainability efforts.",
      image: "/assets/images/news/offshore-wind.jpg",
    },
    {
      slug: "carbon-capture-expansion",
      category: "Sustainability",
      date: "May 10, 2025",
      title: "Carbon Capture Boost",
      excerpt: "Gulf Cryo to triple CO<sub>2</sub> capture with two new plants, accelerating regional sustainability efforts.",
      image: "/assets/images/news/turbine-dusk.jpg",
    },
    {
      slug: "carbon-capture-partnership",
      category: "Healthcare",
      date: "May 10, 2025",
      title: "Carbon Capture Boost",
      excerpt: "Gulf Cryo to triple CO<sub>2</sub> capture with two new plants, accelerating regional sustainability efforts.",
      image: "/assets/images/news/engineers.jpg",
    },
    {
      slug: "people-power-awards",
      category: "Sustainability",
      date: "May 10, 2025",
      title: "People Power",
      excerpt: "Celebrating the 1,200+ professionals driving Gulf Cryo's innovation and growth across 10 countries.",
      image: "/assets/images/news/industry-smoke.jpg",
    },
    {
      slug: "carbon-capture-milestone",
      category: "Oil & Gas",
      date: "May 10, 2025",
      title: "Carbon Capture Boost",
      excerpt: "Gulf Cryo to triple CO<sub>2</sub> capture with two new plants, accelerating regional sustainability efforts.",
      image: "/assets/images/news/smokestacks-sunset.jpg",
    },
    {
      slug: "hydrogen-mobility",
      category: "Sustainability",
      date: "May 10, 2025",
      title: "Hydrogen Innovation",
      excerpt: "A dual-fuel industrial truck hits a key milestone, showcasing hydrogen's growing role in clean mobility.",
      image: "/assets/images/news/industrial-site.jpg",
    },
  ],
};

const detailContent = `
<p>Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old. Richard McClintock, a Latin professor at Hampden-Sydney College in Virginia, looked up one of the more obscure Latin words, consectetur, from a Lorem Ipsum passage, and going through the cites of the word in classical literature, discovered the undoubtable source.</p>
<p></p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</p>
<p>&nbsp;</p>
<p>&nbsp;</p>
<p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use Lorem Ipsum as their default model text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various versions have evolved over the years, sometimes by accident, sometimes on purpose (injected humour and the like).</p>
`;

export const getNewsDetail = (slug: string): NewsDetail | undefined => {
  const item = newsData.items.find((news) => news.slug === slug);
  return item && { ...item, banner: "/assets/images/news/news-details/banner.jpg", content: detailContent };
};

export const getOtherNews = (slug: string, count = 3) => newsData.items.filter((news) => news.slug !== slug).slice(0, count);
