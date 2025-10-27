import { ArrowRightIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

export const ServiceCardWrapperSection = (): JSX.Element => {
  const badges = [{ text: "Pay-per-click" }, { text: "advertising" }];

  return (
    <Card className="w-full bg-green rounded-[45px] border border-solid border-[#191a23] shadow-[0px_5px_0px_#191a23] overflow-hidden">
      <CardContent className="flex items-center justify-between p-[50px]">
        <div className="inline-flex flex-col items-start gap-[93px]">
          <div className="inline-flex flex-col items-start">
            {badges.map((badge, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="bg-white text-black rounded-[7px] px-[7px] py-0 font-h-3 font-[number:var(--h-3-font-weight)] text-[length:var(--h-3-font-size)] tracking-[var(--h-3-letter-spacing)] leading-[var(--h-3-line-height)] [font-style:var(--h-3-font-style)] hover:bg-white"
              >
                {badge.text}
              </Badge>
            ))}
          </div>

          <div className="inline-flex items-center gap-[15px] cursor-pointer">
            <div className="relative w-[41px] h-[41px] flex items-center justify-center">
              <ArrowRightIcon className="w-[41px] h-[41px]" />
            </div>

            <div className="relative w-fit [font-family:'Space_Grotesk',Helvetica] font-normal text-black text-xl tracking-[0] leading-7 whitespace-nowrap">
              Learn more
            </div>
          </div>
        </div>

        <div className="relative w-[210px] h-[147.62px] bg-[url(/tokyo-selecting-a-value-in-the-browser-window-1.png)] bg-[100%_100%]" />
      </CardContent>
    </Card>
  );
};
