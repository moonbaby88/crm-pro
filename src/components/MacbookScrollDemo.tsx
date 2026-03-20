import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";

export function MacbookScrollDemo() {
  return (
    <div className="w-full overflow-hidden bg-transparent">
      <MacbookScroll
        title={
          <span>
            This Macbook is built with Tailwindcss. <br /> No kidding.
          </span>
        }
        badge={
          <a href="https://peerlist.io/manuarora">
            <Badge className="h-10 w-10 -rotate-12 transform" />
          </a>
        }
        src="https://picsum.photos/seed/crm/1920/1080"
        showGradient={false}
      />
    </div>
  );
}

// Peerlist logo
const Badge = ({ className }: { className?: string }) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M56 28C56 43.464 43.464 56 28 56C12.536 56 0 43.464 0 28C0 12.536 12.536 0 28 0C43.464 0 56 12.536 56 28Z"
        fill="#00AA45"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M28 56C43.464 56 56 43.464 56 28C56 12.536 43.464 0 28 0C12.536 0 0 12.536 0 28C0 43.464 12.536 56 28 56ZM13.72 17.528V43H20.448V33.64H24.312C31.368 33.64 36.632 28.936 36.632 21.256C36.632 15.6 32.712 11.256 25.32 11.256H13.72V17.528ZM20.448 27.592V17.528H24.424C28.008 17.528 30.024 19.432 30.024 22.56C30.024 25.688 28.008 27.592 24.424 27.592H20.448Z"
        fill="#00AA45"
      />
    </svg>
  );
};
