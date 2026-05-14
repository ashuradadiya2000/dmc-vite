import  { useState } from "react";
import slider_image_1 from "../../../../../src/assets/images/competitive-research/images/MainBody/slider-img-1.webp";
import slider_image_2 from "../../../../../src/assets/images/competitive-research/images/MainBody/slider-img-2.webp";
import slider_image_3 from "../../../../../src/assets/images/competitive-research/images/MainBody/slider-img-3.webp";
import { Splide, SplideSlide } from "@splidejs/react-splide";
// import "@splidejs/react-splide/css";

const StrategiesSlider = () => {
  const sampleItems = [
    {
      id: 1,
      image: slider_image_1,
      title: "Paid Competitor Research",
      desc: "Gain a competitive edge with our Paid Competitor Research services. Uncover your rivals’ ad strategies, keywords, and budget insights. Analyze performance across platforms to optimize your campaigns. Stay ahead with real-time data and actionable intelligence.",
    },
    {
      id: 2,
      image: slider_image_2,
      title: "Organic Competitor Research",
      desc: `Uncover competitors’ top organic keywords, backlinks, and content strategies. Gain actionable SEO insights to boost rankings, close gaps, and grow traffic. Stay ahead with smart, data-driven Organic Competitor Research.`,
    },
    {
      id: 3,
      image: slider_image_3,
      title: "Backlink Insights",
      desc: `Uncover who’s linking to your competitors and how strong those backlinks are. Analyze link quality, domain authority, and anchor text to find high-value opportunities for your own SEO strategy.`,
    },
  ];

  const [splideRef, setSplideRef] = useState(null);

  const [centeredIndex, setCenteredIndex] = useState(1); // Start with the second item centered

  // Handle move event to dynamically track the centered slide
  const handleMove = (splide) => {
    const centerSlideIndex = splide.index;
    setCenteredIndex(centerSlideIndex);
  };

  const nextSlide = () => {
    if (splideRef) {
      splideRef.go(">");
    }
  };

  const prevSlide = () => {
    if (splideRef) {
      splideRef.go("<");
    }
  };
  return (
    <div className="d-flex flex-column align-items-center bg-white">
      <div className="container">
        <div className="row justify-content-center competitive-research-slider-div">
          <Splide
            options={{
              type: "slide",
              perPage: 3,
              gap: "0.1rem",
              arrows: false, // Disable default arrows
              pagination: false,
              focus: "center",
              breakpoints: {
                640: {
                  perPage: 1,
                },
                768: {
                  perPage: 2,
                },
                1024: {
                  perPage: 3,
                },
              },
            }}
            ref={setSplideRef}
            onMove={handleMove}
          >
            {sampleItems.map((item, index) => {
              return (
                <SplideSlide
                  key={item.id}
                  className={`splideSlide ${
                    index === centeredIndex ? "splide-center" : ""
                  }`}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "350px",
                    }}
                    className={`slide-card-div ${
                      index === centeredIndex ? "active-slide-card-div" : ""
                    }`}
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{ width: "100%", height: "200px" }}
                      className="object-fit-contain rounded"
                    />
                    <div className="slide-content-div">
                      <p className="slide-title">{item?.title}</p>
                      <p className="slide-description">{item?.desc}</p>
                    </div>
                  </div>
                </SplideSlide>
              );
            })}
          </Splide>
          <div className="custom-nav-buttons">
            <button
              className="btn btn-light custom-prev-btn"
              style={{
                pointerEvents: centeredIndex == 0 ? "none" : "auto",
                opacity: centeredIndex == 0 ? 0.5 : 1,
              }}
              onClick={prevSlide}
            >
              <i className="ri-arrow-left-line"></i>
            </button>

            <button
              className="btn btn-light custom-next-btn"
              style={{
                pointerEvents:
                  centeredIndex == sampleItems?.length - 1 ? "none" : "auto",
                opacity: centeredIndex == sampleItems?.length - 1 ? 0.5 : 1,
              }}
              onClick={nextSlide}
            >
              <i className="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategiesSlider;
