import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

export const ServiceCardSection = (): JSX.Element => {
  return (
    <Card className="w-full bg-white rounded-[45px] border border-solid border-[#191a23] shadow-[0px_5px_0px_#191a23] overflow-hidden">
      <CardContent className="flex flex-col gap-7 p-10">
        <div className="flex items-start justify-between w-full">
          <div className="flex items-end gap-5">
            <Avatar className="w-[102.82px] h-[102.82px]">
              <AvatarImage src="/picture-1.png" alt="Jane Doe" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>

            <div className="flex flex-col justify-end">
              <h4 className="font-h-4 font-[number:var(--h-4-font-weight)] text-[#000000] text-[length:var(--h-4-font-size)] tracking-[var(--h-4-letter-spacing)] leading-[var(--h-4-line-height)] [font-style:var(--h-4-font-style)]">
                Jane Doe
              </h4>
              <p className="font-p font-[number:var(--p-font-weight)] text-[#000000] text-[length:var(--p-font-size)] tracking-[var(--p-letter-spacing)] leading-[var(--p-line-height)] [font-style:var(--p-font-style)]">
                Director of Operations
              </p>
            </div>
          </div>

          <img
            className="w-[34px] h-[34px]"
            alt="Social icon"
            src="/social-icon-1.png"
          />
        </div>

        <Separator className="w-full" />

        <p className="font-p font-[number:var(--p-font-weight)] text-[#000000] text-[length:var(--p-font-size)] tracking-[var(--p-letter-spacing)] leading-[var(--p-line-height)] [font-style:var(--p-font-style)]">
          7+ years of experience in project management and team leadership.
          Strong organizational and communication skills
        </p>
      </CardContent>
    </Card>
  );
};
