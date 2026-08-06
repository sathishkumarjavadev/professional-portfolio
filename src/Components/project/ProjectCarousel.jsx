import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

const ProjectCarousel = ({ screenshots, title }) => {
  console.log("Screenshots:", screenshots);
  const [current, setCurrent] = useState(0);

  const previousSlide = () => {
    setCurrent((prev) => (prev === 0 ? screenshots.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev === screenshots.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative">
      {/* Image */}

      <div className="overflow-hidden rounded-2xl border border-slate-800 shadow-2xl">
        <img
          src={screenshots[current]}
          alt={`${title} Screenshot ${current + 1}`}
          className="h-[500px] w-full object-cover"
        />
      </div>

      {/* Previous Button */}

      <button
        onClick={previousSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 p-3 text-white transition hover:bg-cyan-500"
      >
        <FaChevronLeft />
      </button>

      {/* Next Button */}

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-slate-900/80 p-3 text-white transition hover:bg-cyan-500"
      >
        <FaChevronRight />
      </button>

      {/* Dots */}

      <div className="mt-6 flex justify-center gap-3">
        {screenshots.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-3 w-3 rounded-full transition ${
              current === index ? "bg-cyan-400" : "bg-slate-600"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectCarousel;
