import React from "react";

const testimonialsData = [
  {
    id: 1,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    author: "John Smith",
    position: "Marketing Director at XYZ Corp",
    bubbleImage: "/bubble.svg",
    bubbleClass: "absolute top-0 left-[346px] w-[260px] h-[266px]",
  },
  {
    id: 2,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    author: "John Smith",
    position: "Marketing Director at XYZ Corp",
    bubbleImage: "/bubble-1.svg",
    bubbleClass: "bg-[url(/bubble-1.svg)] bg-[100%_100%]",
  },
  {
    id: 3,
    text: '"We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence."',
    author: "John Smith",
    position: "Marketing Director at XYZ Corp",
    bubbleImage: "/bubble-2.svg",
    bubbleClass: "absolute top-0 left-0 w-[274px] h-[266px]",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="w-full bg-dark rounded-[45px] overflow-hidden py-[84px]">
      <div className="flex flex-col items-center gap-[124px]">
        <div className="flex items-start gap-[100px] overflow-x-auto px-[346px]">
          {testimonialsData.map((testimonial) => (
            <div
              key={testimonial.id}
              className="inline-flex flex-col items-end gap-5 flex-shrink-0"
            >
              <div className="relative w-[606px] h-[266px]">
                {testimonial.id === 2 ? (
                  <div className={testimonial.bubbleClass}>
                    <div className="absolute top-12 left-[52px] w-[502px] font-p font-[number:var(--p-font-weight)] text-white text-[length:var(--p-font-size)] tracking-[var(--p-letter-spacing)] leading-[var(--p-line-height)] [font-style:var(--p-font-style)]">
                      {testimonial.text}
                    </div>
                  </div>
                ) : (
                  <>
                    <img
                      className={testimonial.bubbleClass}
                      alt="Bubble"
                      src={testimonial.bubbleImage}
                    />
                    <div className="absolute top-12 left-[52px] w-[502px] font-p font-[number:var(--p-font-weight)] text-white text-[length:var(--p-font-size)] tracking-[var(--p-letter-spacing)] leading-[var(--p-line-height)] [font-style:var(--p-font-style)]">
                      {testimonial.text}
                    </div>
                  </>
                )}
              </div>

              <div className="relative w-[526px] [font-family:'Space_Grotesk',Helvetica] font-normal text-transparent text-xl tracking-[0] leading-5">
                <span className="font-[number:var(--h-4-font-weight)] text-[#b9ff66] font-h-4 [font-style:var(--h-4-font-style)] tracking-[var(--h-4-letter-spacing)] leading-[var(--h-4-line-height)] text-[length:var(--h-4-font-size)]">
                  {testimonial.author}
                  <br />
                </span>
                <span className="text-white text-lg">
                  {testimonial.position}
                </span>
              </div>
            </div>
          ))}
        </div>

        <img className="w-[567px]" alt="Navigation" src="/navigation.svg" />
      </div>
    </section>
  );
};
