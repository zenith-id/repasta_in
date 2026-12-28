"use client";

import { SectionHeader } from "@/components/shared";
import { StepCard, StepCardContent } from "@/components/common/how-it-works";
import { sopSteps, sopHeader } from "@/constants/sections/sop";

export function Sop() {
  return (
    <section
      id="sop"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-card overflow-hidden content-visibility-auto"
      aria-labelledby="sop-heading"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeader
          badge={sopHeader.tag}
          titlePrefix="Standar "
          titleHighlight="Pengerjaan Kami"
          desc={sopHeader.desc}
          variant={1}
          align="center"
          id="sop-heading"
          mb="mb-16"
        />

        <div className="flex flex-col gap-0">
          {sopSteps.map((step, i) => {
            const isLast = i === sopSteps.length - 1;
            return (
              <StepCard
                key={step.num}
                num={step.num}
                icon={step.icon}
                index={i}
                isLast={isLast}
              >
                <StepCardContent
                  title={step.title}
                  desc={step.desc}
                  badge={step.badge}
                />
              </StepCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
