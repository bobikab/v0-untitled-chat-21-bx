export default function CountrySelector() {
  return (
    <div
      className="w-full bg-black text-white py-3 flex items-center justify-between px-6 md:px-[250px]"
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}
    >
      <div>
        <p className="text-[14.5px] font-normal leading-[1.2]">
          Избери друга държава или регион, за да видиш специфично съдържание за своята локация.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <button className="flex items-center justify-between gap-2 bg-[#333333] rounded-[6px] px-4 py-2 h-[36px] w-[180px]">
            <div className="flex items-center gap-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M20 6L9 17L4 12" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-[14.5px]">България</span>
            </div>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 9L12 15L18 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <button className="bg-white text-black rounded-[20px] px-6 py-2 h-[36px] text-[14.5px] font-medium flex items-center justify-center">
          Продължете
        </button>
        <button className="p-1.5 h-[36px] w-[36px] flex items-center justify-center">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M18 6L6 18M6 6L18 18"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}
