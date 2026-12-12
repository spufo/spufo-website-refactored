import { useId } from "react";

// The five slices share one photograph so the ridge continues across the gaps.
const panels = [
  { x: 0, y: 153, height: 324 },
  { x: 130, y: 82, height: 445 },
  { x: 260, y: 12, height: 554 },
  { x: 390, y: 94, height: 430 },
  { x: 520, y: 180, height: 280 },
];

export default function AlpinePhoto() {
  const clip = useId();
  const tone = useId();
  return (
    <svg className="alpine-photo" viewBox="0 0 640 578" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          {panels.map((panel) => (
            <rect key={panel.x} {...panel} width="120" />
          ))}
        </clipPath>
        <filter
          id={tone}
          colorInterpolationFilters="sRGB"
          x="0"
          y="0"
          filterUnits="userSpaceOnUse"
          width="640"
          height="578"
        >
          <feColorMatrix values="0.67 0.28 0.05 0 0  0.67 0.28 0.05 0 0  0.67 0.28 0.05 0 0  0 0 0 1 0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues="0.02 0.07 0.09 0.13 0.39 1" />
            <feFuncG type="table" tableValues="0.035 0.11 0.19 0.29 0.72 1" />
            <feFuncB type="table" tableValues="0.05 0.15 0.28 0.46 0.91 1" />
          </feComponentTransfer>
        </filter>
      </defs>
      <image
        href="/assets/images/matterhorn-cropped.jpg"
        x="-304"
        y="-164"
        width="1990"
        height="874"
        clipPath={`url(#${clip})`}
        filter={`url(#${tone})`}
      />
      <path
        d="M0 95h16m-8-8v16M624 95h16m-8-8v16M0 525h16m-8-8v16m616-8h16m-8-8v16"
        stroke="currentColor"
        opacity=".5"
      />
    </svg>
  );
}
