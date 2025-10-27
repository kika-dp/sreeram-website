import { ArrowRightIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";

const badges = [{ text: "Content" }, { text: "Creation" }];

export const NavigationSection = (): JSX.Element => {
  return (
    <section className="flex w-full items-center justify-between p-[50px] bg-green rounded-[45px] overflow-hidden border border-solid border-[#191a23] shadow-[0px_5px_0px_#191a23]">
      <div className="inline-flex flex-col items-start gap-[93px] flex-[0_0_auto]">
        <div className="inline-flex flex-col items-start gap-0">
          {badges.map((badge, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="px-[7px] py-0 bg-white rounded-[7px] font-h-3 font-[number:var(--h-3-font-weight)] text-[#000000] text-[length:var(--h-3-font-size)] tracking-[var(--h-3-letter-spacing)] leading-[var(--h-3-line-height)] [font-style:var(--h-3-font-style)] hover:bg-white"
            >
              {badge.text}
            </Badge>
          ))}
        </div>

        <button className="inline-flex items-center gap-[15px] flex-[0_0_auto] bg-transparent border-0 cursor-pointer p-0">
          <ArrowRightIcon className="w-[41px] h-[41px]" />
          <span className="[font-family:'Space_Grotesk',Helvetica] font-normal text-black text-xl tracking-[0] leading-7 whitespace-nowrap">
            Learn more
          </span>
        </button>
      </div>

      <div className="w-[210px] h-[195.91px] bg-[url(/tokyo-many-browser-windows-with-different-information-1.png)] bg-[100%_100%]" />
    </section>
  );
};
