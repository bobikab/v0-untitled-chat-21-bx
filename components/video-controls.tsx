interface VideoControlsProps {
  currentSlide: number
  totalSlides: number
}

export default function VideoControls({ currentSlide, totalSlides }: VideoControlsProps) {
  return (
    <div className="flex items-center space-x-2 bg-[rgba(60,60,60,0.3)] backdrop-blur-md rounded-full px-4 py-2">
      <button
        className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(60,60,60,0.5)] hover:bg-[rgba(80,80,80,0.5)] transition-colors duration-200"
        aria-label="Pause video"
      >
        <div className="h-4 w-4 flex items-center justify-center">
          <div className="h-3.5 w-1 bg-white rounded-sm mr-0.5"></div>
          <div className="h-3.5 w-1 bg-white rounded-sm"></div>
        </div>
      </button>

      <div className="flex items-center space-x-2">
        <div className="h-1 w-24 bg-[rgba(255,255,255,0.2)] rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full"
            style={{ width: `${(currentSlide / totalSlides) * 100}%` }}
          ></div>
        </div>

        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            className={`h-2 w-2 rounded-full ${
              index + 1 === currentSlide ? "bg-white" : "bg-[rgba(255,255,255,0.4)]"
            } hover:bg-white transition-colors duration-200`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  )
}
