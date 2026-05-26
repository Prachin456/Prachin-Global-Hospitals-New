import React from "react";
export default function HomeProcess() {
  const steps = [
    {
      id: "01",
      title: "Book Appointment",
      desc: "Easily book your appointment online or by phone at your convenience, with quick confirmation for your visit.",
    },
    {
      id: "02",
      title: "Medical Consultation",
      desc: "Consult for expert solutions, Detailed evaluation, and Individual counselling for your concerns.",
    },
    {
      id: "03",
      title: "Treatment & Care",
      desc: "Receive personalized treatment with continuous care and monitoring to support your recovery.",
    },
  ];
  const videos = [
    "https://www.youtube.com/embed/EsolC5znH1Q",
    "https://www.youtube.com/embed/zMOAdGLr-bw",
    "https://www.youtube.com/embed/pnU8rC564uA",
    "https://www.youtube.com/embed/sMl_jXBBxx8",
    "https://www.youtube.com/embed/pYKgqa09rEo",
    "https://www.youtube.com/embed/bwjc-goj7fI",
    "https://www.youtube.com/embed/Zvg-lZn78ZI",
    "https://www.youtube.com/embed/HBYTwWuk9Ig",
    "https://www.youtube.com/embed/ror-TG8oZVs",
    "https://www.youtube.com/embed/vtF3BpBZoSw",
    "https://www.youtube.com/embed/vhfOUz5rs5U",
    "https://www.youtube.com/embed/GACA8K8U3gY",
    "https://www.youtube.com/embed/HzuzvCtT2_E",
    "https://www.youtube.com/embed/BahKPURL3wA",
    "https://www.youtube.com/embed/wNqoUz_7I9Q",
    "https://www.youtube.com/embed/rBAD-u7ZlIc",
    "https://www.youtube.com/embed/8XNmfP6LEX0",
  ];
  return (
    <div className="w-full xl:max-w-[95%] 3xl:max-w-[85%] mx-auto px-6 md:px-10 xl:px-20 py-10 ">
      {/* Heading */}
      <div className="">
        <div className="text-center max-w-4xl mx-auto">
          <h2 className="text-[22px] md:text-[34px] 3xl:text-[42px]  font-manrope font-semibold  leading-tight mb-5">
            Seamless Care in{" "}
            <span className="italic font-light font-instrumental text-[#5187af]">
              Three Steps
            </span>
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8 ">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group flex flex-col h-full gap-[12px] relative pb-6 cursor-pointer"
            >
              {/* Step Number */}
              <p className="text-[#66686C] text-[14px] 3xl:text-[15px] font-normal font-manrope">
                ({step.id})
              </p>

              {/* Title */}
              <h3 className="text-[16px] md:text-[18px] font-semibold text-[#00040B] font-manrope">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-[#66686C] leading-[26px] font-normal font-manrope text-[14px] 3xl:text-[15px]">
                {step.desc}
              </p>

              {/* Bottom Line */}
              <div className="h-[4px] mt-auto bg-gray-200 relative overflow-hidden">
                <div
                  className={`absolute left-0 top-0 h-full bg-[#094ca0] transition-all duration-300 ${
                    index === 0 ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-[90%] mx-auto">
        {videos.slice(0, 6).map((video, index) => (
              <div
                key={index}
                className="rounded-3xl overflow-hidden shadow-md bg-white hover:shadow-xl transition duration-300"
              >
                <div className="relative w-full aspect-video">
                  <iframe
                    src={video}
                    title={`video-${index}`}
                    className="absolute top-0 left-0 w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            ))}
      </div>
    </div>
  );
}
