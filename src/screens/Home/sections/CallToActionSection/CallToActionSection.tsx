import React from "react";
import { Button } from "../../../../components/ui/button";

export const CallToActionSection = (): JSX.Element => {
  return (
    <section className="w-full bg-grey rounded-[45px] px-[60px] py-[60px]">
      <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-[275px]">
        <div className="flex flex-col gap-[26px] flex-1 max-w-[500px]">
          <h2 className="font-h-3 font-[number:var(--h-3-font-weight)] text-[#000000] text-[length:var(--h-3-font-size)] tracking-[var(--h-3-letter-spacing)] leading-[var(--h-3-line-height)] [font-style:var(--h-3-font-style)]">
            Let&apos;s make things happen
          </h2>

          <p className="font-p font-[number:var(--p-font-weight)] text-[#000000] text-[length:var(--p-font-size)] tracking-[var(--p-letter-spacing)] leading-[var(--p-line-height)] [font-style:var(--p-font-style)]">
            Contact us today to learn more about how our digital marketing
            services can help your business grow and succeed online.
          </p>

          <Button className="bg-dark text-white px-[35px] py-5 rounded-[14px] h-auto hover:bg-dark/90 w-fit">
            <span className="[font-family:'Space_Grotesk',Helvetica] font-normal text-xl text-center tracking-[0] leading-7 whitespace-nowrap">
              Get your free proposal
            </span>
          </Button>
        </div>

        <div className="flex-shrink-0">
          <div className="relative w-[300px] h-[200px] lg:w-[345px] lg:h-[227px]">
            <svg
              width="345"
              height="227"
              viewBox="0 0 345 227"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <ellipse
                cx="172.5"
                cy="200.5"
                rx="172.5"
                ry="26.5"
                fill="#191A23"
                fillOpacity="0.1"
              />
              <circle cx="172" cy="113" r="113" fill="#B9FF66" />
              <path
                d="M172 0C133.131 0 95.8387 15.4464 68.8335 42.9289C41.8284 70.4113 26.5 108.348 26.5 147.5H172V0Z"
                fill="#191A23"
              />
              <rect x="140" y="80" width="64" height="80" rx="8" fill="white" />
              <circle cx="172" cy="100" r="12" fill="#191A23" />
              <rect
                x="152"
                y="120"
                width="40"
                height="4"
                rx="2"
                fill="#E5E5E5"
              />
              <rect
                x="152"
                y="130"
                width="32"
                height="4"
                rx="2"
                fill="#E5E5E5"
              />
              <rect
                x="152"
                y="140"
                width="36"
                height="4"
                rx="2"
                fill="#E5E5E5"
              />
              <path d="M220 100L240 90L240 110L220 100Z" fill="#B9FF66" />
              <path d="M230 95L250 85L270 95L250 105L230 95Z" fill="#191A23" />
              <circle cx="250" cy="95" r="8" fill="white" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
};
