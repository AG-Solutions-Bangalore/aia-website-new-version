import { useEffect, useRef, useState } from "react";

const CountUp = ({ end, duration = 2000, suffix = "" }) => {
  // Keep the first render identical in SSG and the browser. The counter can
  // still animate when its viewport observer fires, but it must not change
  // the server snapshot before hydration completes.
  const [count, setCount] = useState(end);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setCount(0);
          setStarted(true);
        }
      },
      { threshold: 0.4 },
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;

    let start = 0;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(end % 1 === 0 ? Math.floor(start) : start.toFixed(1));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [started, end, duration]);

  return (
    <span ref={ref} className="relative inline-grid align-baseline tabular-nums">
      <span className="invisible col-start-1 row-start-1 whitespace-nowrap" aria-hidden="true">
        {end.toLocaleString()}
        {suffix}
      </span>
      <span className="absolute inset-0 whitespace-nowrap">
        {count.toLocaleString()}
        {suffix}
      </span>
    </span>
  );
};


export default CountUp
