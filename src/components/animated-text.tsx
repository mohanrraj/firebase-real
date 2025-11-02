import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  baseText: string;
  className?: string;
}

const AnimatedText = ({ baseText, className }: AnimatedTextProps) => {
  const duration = baseText.length * 0.1;

  return (
    <div className={cn("relative inline-block", className)}>
      <svg
        className="absolute top-0 left-0 w-full h-full"
        viewBox="0 0 500 50"
        preserveAspectRatio="xMidYMid meet"
      >
        <text
          x="50%"
          y="50%"
          dy=".35em"
          textAnchor="middle"
          className="fill-none stroke-white stroke-1"
          style={{
            strokeDasharray: 500,
            strokeDashoffset: 500,
            animation: `draw ${duration}s ease-out forwards`,
            animationDelay: "0.2s",
          }}
        >
          {baseText}
        </text>
      </svg>
      <span className="relative invisible">{baseText}</span>
      <span
        className={cn(
          "absolute top-0 left-0 w-full h-full overflow-hidden whitespace-nowrap",
          "animate-[type_3s_steps(40,end)_1.2s_forwards]"
        )}
        style={{ animation: `type ${duration}s steps(${baseText.length}, end) forwards`, animationDelay: "1s" }}
      >
        {baseText}
      </span>
    </div>
  );
};

export default AnimatedText;
