import { useState, useRef, useEffect } from "react";

const Index = () => {
  const [isLampOn, setIsLampOn] = useState(false);
  const [stringPull, setStringPull] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const stringRef = useRef<HTMLDivElement>(null);
  const initialY = useRef(0);

  const PULL_THRESHOLD = 50;

  const handleStart = (clientY: number) => {
    setIsDragging(true);
    initialY.current = clientY;
  };

  const handleMove = (clientY: number) => {
    if (!isDragging) return;
    const delta = clientY - initialY.current;
    const pull = Math.max(0, Math.min(delta, PULL_THRESHOLD * 1.5));
    setStringPull(pull);
  };

  const handleEnd = () => {
    setIsDragging(false);
    if (stringPull >= PULL_THRESHOLD) {
      setIsLampOn(!isLampOn);
    }
    setStringPull(0);
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientY);
    const handleMouseUp = () => handleEnd();
    const handleTouchMove = (e: TouchEvent) => handleMove(e.touches[0].clientY);
    const handleTouchEnd = () => handleEnd();

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, stringPull]);

  return (
    <div className="flex min-h-screen items-center justify-center relative">
      {/* Hint text */}
      <div className="absolute top-8 text-center animate-fade-in">
        <p className="text-muted-foreground text-sm md:text-base">
          Pull the string to make the lamp smile 🥺
        </p>
      </div>

      {/* Main lamp container */}
      <div className="relative flex flex-col items-center">
        {/* Lamp */}
        <div
          className="relative transition-all duration-700 ease-out"
          style={{
            filter: isLampOn
              ? "drop-shadow(0 0 40px hsl(45 100% 50% / 0.6)) drop-shadow(0 0 80px hsl(45 100% 50% / 0.4))"
              : "none",
          }}
        >
          {/* Glow effect behind lamp */}
          {isLampOn && (
            <div
              className="absolute inset-0 rounded-full blur-3xl animate-fade-in"
              style={{
                background: "radial-gradient(circle, hsl(45 100% 50% / 0.3), transparent 70%)",
                width: "300px",
                height: "300px",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
              }}
            />
          )}

          <svg
            width="200"
            height="240"
            viewBox="0 0 200 240"
            className="relative z-10"
            style={{
              filter: "drop-shadow(0 4px 6px rgba(0, 0, 0, 0.3))",
            }}
          >
            {/* Pull string attached to right side */}
            <g
              className="cursor-pointer select-none touch-none"
              onMouseDown={(e) => handleStart(e.clientY)}
              onTouchStart={(e) => handleStart(e.touches[0].clientY)}
              style={{
                transform: `translateY(${stringPull}px)`,
                transition: isDragging ? "none" : "transform 0.3s ease-out",
              }}
            >
              {/* String line from lamp to handle */}
              <line
                x1="150"
                y1="140"
                x2="150"
                y2={140 + 40 + stringPull}
                stroke="white"
                strokeWidth="2"
                opacity="0.8"
              />
              {/* String handle */}
              <circle
                cx="150"
                cy={140 + 40 + stringPull}
                r="8"
                fill="white"
                opacity="0.9"
                stroke="rgba(255,255,255,0.6)"
                strokeWidth="2"
              />
            </g>

            {/* Lampshade */}
            <path
              d="M 60 80 L 40 140 L 160 140 L 140 80 Z"
              fill={isLampOn ? "hsl(45 100% 85%)" : "hsl(220 10% 65%)"}
              className="transition-all duration-700"
            />
            <path
              d="M 60 80 L 40 140 L 160 140 L 140 80 Z"
              fill="none"
              stroke="hsl(220 20% 40%)"
              strokeWidth="2"
            />

            {/* Light inside lampshade when on */}
            {isLampOn && (
              <>
                <ellipse
                  cx="100"
                  cy="135"
                  rx="55"
                  ry="8"
                  fill="hsl(45 100% 70%)"
                  opacity="0.9"
                  className="animate-fade-in"
                />
                <ellipse
                  cx="100"
                  cy="110"
                  rx="40"
                  ry="30"
                  fill="hsl(45 100% 60%)"
                  opacity="0.6"
                  className="animate-fade-in"
                />
              </>
            )}

            {/* Cute face on lampshade */}
            <g className="transition-all duration-700">
              {/* Eyes */}
              <circle
                cx="80"
                cy="105"
                r="6"
                fill={isLampOn ? "hsl(220 20% 30%)" : "hsl(220 20% 40%)"}
              />
              <circle
                cx="120"
                cy="105"
                r="6"
                fill={isLampOn ? "hsl(220 20% 30%)" : "hsl(220 20% 40%)"}
              />
              {/* Smile when on, sad face when off */}
              {isLampOn ? (
                <path
                  d="M 75 115 Q 100 125 125 115"
                  fill="none"
                  stroke="hsl(220 20% 30%)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M 75 125 Q 100 115 125 125"
                  fill="none"
                  stroke="hsl(220 20% 40%)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
            </g>

            {/* Lamp base/stand */}
            <rect
              x="95"
              y="140"
              width="10"
              height="50"
              fill="hsl(220 20% 20%)"
              rx="2"
            />
            {/* Base plate */}
            <ellipse
              cx="100"
              cy="195"
              rx="35"
              ry="8"
              fill="hsl(220 20% 20%)"
            />
            <ellipse
              cx="100"
              cy="195"
              rx="35"
              ry="8"
              fill="none"
              stroke="hsl(220 20% 15%)"
              strokeWidth="2"
            />
          </svg>
          
          {/* Floating kiss emojis in front of lamp */}
          {isLampOn && (
            <div className="absolute inset-0 pointer-events-none">
              {[...Array(8)].map((_, i) => {
                const angle = (i * 360) / 8;
                const radius = 120;
                const x = Math.cos((angle * Math.PI) / 180) * radius;
                const y = Math.sin((angle * Math.PI) / 180) * radius;
                
                return (
                  <div
                    key={i}
                    className="absolute text-2xl md:text-3xl"
                    style={{
                      left: "50%",
                      top: "50%",
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                      animation: `fade-in 0.7s ease-out ${i * 0.1}s both, float 3s ease-in-out ${i * 0.3}s infinite`,
                    }}
                  >
                    💋
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Birthday message */}
        <div
          className={`mt-12 text-center transition-all duration-700 ${
            isLampOn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <h1
            className="text-2xl md:text-4xl font-bold text-glow mb-4"
            style={{ color: "hsl(45 100% 70%)" }}
          >
            happiest birthday sweetu, i love you!❤️❤️
          </h1>
          <p
            className="text-lg md:text-xl text-glow"
            style={{ color: "hsl(45 100% 70%)" }}
          >
            - from sohniye
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;
