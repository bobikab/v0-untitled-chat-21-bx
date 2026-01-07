import Navigation from "@/components/navigation"

export default function NextStationPage() {
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="min-h-screen bg-white dark:bg-[#000000] pt-24 pb-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Product Name */}
          <h1 className="text-center text-[56px] sm:text-[64px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">
            Next Station
          </h1>

          {/* Brilliant with rainbow effect */}
          <h2 className="text-center text-[56px] sm:text-[80px] md:text-[96px] font-semibold mb-16 leading-none">
            <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Bri</span>
            <span className="inline-block relative">
              <span className="bg-gradient-to-r from-[#FFD60A] via-[#FF9500] via-[#FF2D55] via-[#BF5AF2] via-[#0A84FF] to-[#32D74B] bg-clip-text text-transparent">
                llia
              </span>
            </span>
            <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">nt.</span>
          </h2>

          {/* Product Images */}
          <div className="mb-12 flex justify-center items-end gap-2 sm:gap-4">
            <img
              src="/colorful-next-js-app-interface-green-theme.jpg"
              alt="Next Station in Green"
              className="w-[14%] h-auto"
            />
            <img
              src="/colorful-next-js-app-interface-yellow-theme.jpg"
              alt="Next Station in Yellow"
              className="w-[14%] h-auto"
            />
            <img
              src="/colorful-next-js-app-interface-orange-theme.jpg"
              alt="Next Station in Orange"
              className="w-[14%] h-auto"
            />
            <img
              src="/colorful-next-js-app-interface-pink-theme.jpg"
              alt="Next Station in Pink"
              className="w-[14%] h-auto"
            />
            <img
              src="/colorful-next-js-app-interface-purple-theme.jpg"
              alt="Next Station in Purple"
              className="w-[14%] h-auto"
            />
            <img
              src="/colorful-next-js-app-interface-blue-theme.jpg"
              alt="Next Station in Blue"
              className="w-[14%] h-auto"
            />
            <img
              src="/colorful-next-js-app-interface-silver-theme.jpg"
              alt="Next Station in Silver"
              className="w-[14%] h-auto"
            />
          </div>

          {/* Tagline with gradient */}
          <p className="text-center text-[21px] sm:text-[28px] font-semibold mb-8">
            <span className="bg-gradient-to-r from-[#0A84FF] to-[#BF5AF2] bg-clip-text text-transparent">
              Built for Next Intelligence.
            </span>
          </p>

          {/* CTA Button */}
          <div className="flex justify-center">
            <button className="bg-[#0071e3] hover:bg-[#0077ED] text-white font-normal text-[17px] px-8 py-3 rounded-full transition-colors duration-200">
              Buy
            </button>
          </div>
        </div>
      </section>

      {/* Secondary Navigation */}
      <section className="sticky top-0 z-40 bg-white/80 dark:bg-[#000000]/80 backdrop-blur-xl border-b border-[#d2d2d7] dark:border-[#424245]">
        <div className="max-w-[980px] mx-auto px-4">
          <div className="flex items-center justify-between h-12">
            <div className="font-semibold text-[21px] text-[#1d1d1f] dark:text-[#f5f5f7]">Next Station</div>
            <nav className="flex items-center gap-8">
              <a
                href="#overview"
                className="text-[12px] text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#2997ff] border-b-2 border-[#1d1d1f] dark:border-[#f5f5f7] pb-[11px]"
              >
                Overview
              </a>
              <a
                href="#tech-specs"
                className="text-[12px] text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#2997ff]"
              >
                Tech Specs
              </a>
              <a
                href="#compare"
                className="text-[12px] text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#2997ff]"
              >
                Compare
              </a>
              <a
                href="#switch"
                className="text-[12px] text-[#1d1d1f] dark:text-[#f5f5f7] hover:text-[#0071e3] dark:hover:text-[#2997ff]"
              >
                Switch to Next
              </a>
              <button className="bg-[#0071e3] hover:bg-[#0077ED] text-white text-[12px] px-4 py-1 rounded-full transition-colors duration-200">
                Buy
              </button>
            </nav>
          </div>
        </div>
      </section>

      {/* Get the Highlights Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-12">
            <h2 className="text-[48px] sm:text-[64px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
              Get the highlights.
            </h2>
            <div className="flex items-center gap-6">
              <a href="#announcement" className="flex items-center gap-2 text-[#0071e3] hover:underline text-[17px]">
                Watch the announcement
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
              </a>
              <a href="#asl" className="flex items-center gap-2 text-[#0071e3] hover:underline text-[17px]">
                Watch in ASL
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Carousel Card */}
          <div className="relative bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] overflow-hidden">
            <div className="grid md:grid-cols-2 gap-8 items-center p-12 md:p-16 min-h-[600px]">
              {/* Left: Text Content */}
              <div className="space-y-4">
                <h3 className="text-[40px] sm:text-[48px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] leading-tight">
                  New vibrant colors.
                  <br />
                  Strikingly thin design.
                  <br />
                  It's the world's best
                  <br />
                  all-in-one desktop.
                </h3>
              </div>

              {/* Right: Product Image */}
              <div className="flex justify-center items-center">
                <img
                  src="/purple-next-station-desktop-computer-at-angle-show.jpg"
                  alt="Next Station in Purple"
                  className="w-full h-auto max-w-[600px]"
                />
              </div>
            </div>

            {/* Carousel Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4">
              <button
                className="w-10 h-10 rounded-full bg-white/90 dark:bg-[#424245]/90 backdrop-blur-sm flex items-center justify-center hover:bg-white dark:hover:bg-[#424245] transition-colors"
                aria-label="Pause carousel"
              >
                <svg className="w-4 h-4 text-[#1d1d1f] dark:text-[#f5f5f7]" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M5.75 3a.75.75 0 00-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V3.75A.75.75 0 007.25 3h-1.5zM12.75 3a.75.75 0 00-.75.75v12.5c0 .414.336.75.75.75h1.5a.75.75 0 00.75-.75V3.75a.75.75 0 00-.75-.75h-1.5z" />
                </svg>
              </button>

              <div className="flex items-center gap-2">
                <div className="w-16 h-1 bg-[#1d1d1f] dark:bg-[#f5f5f7] rounded-full"></div>
                <div className="w-2 h-2 bg-[#86868b] rounded-full"></div>
                <div className="w-2 h-2 bg-[#86868b] rounded-full"></div>
                <div className="w-2 h-2 bg-[#86868b] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Multitasking & Performance Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Large Product Image */}
          <div className="bg-[#e8e3f5] dark:bg-[#2d2640] rounded-[28px] overflow-hidden p-8 sm:p-12 mb-8">
            <div className="flex justify-center items-center min-h-[500px]">
              <img
                src="/images/design-mode/Screenshot%202025-10-12%20at%2023.06.52.png"
                alt="Next Station multitasking display"
                className="w-full h-auto max-w-[900px] rounded-lg"
              />
            </div>
          </div>

          {/* Description Text */}
          <div className="text-center mb-12">
            <p className="text-[21px] sm:text-[24px] text-[#1d1d1f] dark:text-[#f5f5f7] max-w-[980px] mx-auto leading-relaxed">
              Независимо дали управлявате семейния блог, ръководиш бизнес или подготвяш проект за училище, с iMac
              постигаш повече по-бързо – и то на зашеметяващ 4,5K Retina дисплей.
            </p>
          </div>

          {/* Performance Comparison */}
          <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] p-8 sm:p-12">
            <div className="grid md:grid-cols-4 gap-8 items-start">
              {/* M4 Chip Icon */}
              <div className="flex justify-center md:justify-start">
                <div className="w-24 h-24 rounded-2xl border-4 border-[#ff6b35] flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-[#ff6b35] text-[14px] font-semibold">M4</div>
                  </div>
                </div>
              </div>

              {/* Performance Stats */}
              <div className="space-y-2">
                <div className="text-[#ff6b35] text-[32px] sm:text-[40px] font-semibold leading-none">
                  До 6х по-бърз
                </div>
                <div className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7]">
                  от най-популярния Intel базиран iMac²
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[#ff6b35] text-[32px] sm:text-[40px] font-semibold leading-none">
                  До 2,1х по-бърз
                </div>
                <div className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7]">
                  от iMac с M1 чип при тежки творчески проектми³
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-[#ff6b35] text-[32px] sm:text-[40px] font-semibold leading-none">
                  До 4,5х по-бърз
                </div>
                <div className="text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7]">
                  от най-популярното Windows all-in-one
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Display Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold mb-6">
              <span className="text-[#6b7c93] dark:text-[#8e99ab]">Дисплей.</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Радост за окото.</span>
            </h2>
            <p className="text-[21px] sm:text-[24px] text-[#1d1d1f] dark:text-[#f5f5f7] max-w-[980px] mx-auto leading-relaxed">
              С широкия си 24-инчов Retina дисплей, iMac е идеален за мултитаскинг, гледане на филми, гейминг и още.
              4,5K резолюцията и яркостта от 500 нита предлагат кристално ясни детайли. А с P3 широката цветова гама
              всичко на екрана оживява с над един милиард цвята.
            </p>
          </div>

          {/* Large Display Image */}
          <div className="bg-[#e8e3f5] dark:bg-[#2d2640] rounded-[28px] overflow-hidden p-8 sm:p-12">
            <div className="flex justify-center items-center">
              <img
                src="/images/design-mode/Screenshot%202025-10-12%20at%2023.07.16.png"
                alt="Next Station display showcase"
                className="w-full h-auto max-w-[1000px] rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Take a Closer Look Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <h2 className="text-[48px] sm:text-[64px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-12">
            Take a closer look.
          </h2>

          {/* Product Viewer */}
          <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] overflow-hidden p-8 sm:p-12">
            {/* Product Display */}
            <div className="flex justify-center items-center mb-8 min-h-[500px]">
              <div className="relative">
                <img
                  src="/blue-next-station-desktop-computer-display-with-ab.jpg"
                  alt="Next Station in Blue"
                  className="w-full h-auto max-w-[800px]"
                />
                <div className="absolute bottom-4 right-4 text-[14px] text-[#1d1d1f] dark:text-[#f5f5f7] font-medium">
                  Next Station in Blue
                </div>
              </div>
            </div>

            {/* Color Selector */}
            <div className="flex justify-center">
              <div className="bg-[#d1d5db]/50 dark:bg-[#424245]/50 rounded-full p-3 flex items-center gap-3">
                {/* Blue - Selected */}
                <button
                  className="w-12 h-12 rounded-full bg-[#0A84FF] ring-2 ring-[#1d1d1f] dark:ring-[#f5f5f7] ring-offset-2 ring-offset-[#d1d5db]/50 dark:ring-offset-[#424245]/50 transition-all hover:scale-110"
                  aria-label="Blue"
                />
                {/* Purple */}
                <button
                  className="w-12 h-12 rounded-full bg-[#BF5AF2] hover:scale-110 transition-all"
                  aria-label="Purple"
                />
                {/* Pink */}
                <button
                  className="w-12 h-12 rounded-full bg-[#FF2D55] hover:scale-110 transition-all"
                  aria-label="Pink"
                />
                {/* Orange */}
                <button
                  className="w-12 h-12 rounded-full bg-[#FF9500] hover:scale-110 transition-all"
                  aria-label="Orange"
                />
                {/* Yellow */}
                <button
                  className="w-12 h-12 rounded-full bg-[#FFD60A] hover:scale-110 transition-all"
                  aria-label="Yellow"
                />
                {/* Green */}
                <button
                  className="w-12 h-12 rounded-full bg-[#32D74B] hover:scale-110 transition-all"
                  aria-label="Green"
                />
                {/* Silver */}
                <button
                  className="w-12 h-12 rounded-full bg-[#E5E5EA] hover:scale-110 transition-all"
                  aria-label="Silver"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* macOS Apps Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Apps Display with Scattered Icons */}
          <div className="relative min-h-[600px] mb-12">
            {/* Scattered App Icons */}
            <div className="absolute top-8 left-[10%] w-32 h-32 sm:w-40 sm:h-40">
              <img
                src="/zoom-app-icon-blue-rounded-square.jpg"
                alt="Zoom"
                className="w-full h-full rounded-[28%] shadow-lg"
              />
            </div>
            <div className="absolute top-24 left-[35%] w-20 h-20 sm:w-24 sm:h-24">
              <img
                src="/chrome-browser-icon-colorful-rounded.jpg"
                alt="Chrome"
                className="w-full h-full rounded-[22%] shadow-lg"
              />
            </div>
            <div className="absolute top-12 right-[25%] w-24 h-24 sm:w-28 sm:h-28">
              <img
                src="/canva-design-app-icon-gradient-purple-blue.jpg"
                alt="Canva"
                className="w-full h-full rounded-[24%] shadow-lg"
              />
            </div>
            <div className="absolute top-8 right-[8%] w-32 h-32 sm:w-36 sm:h-36">
              <img
                src="/excel-spreadsheet-icon-green.jpg"
                alt="Excel"
                className="w-full h-full rounded-[26%] shadow-lg"
              />
            </div>
            <div className="absolute top-48 left-[25%] w-24 h-24 sm:w-28 sm:h-28">
              <img
                src="/grammarly-writing-app-icon-teal-green-circle.jpg"
                alt="Grammarly"
                className="w-full h-full rounded-full shadow-lg"
              />
            </div>
            <div className="absolute top-40 right-[15%] w-28 h-28 sm:w-32 sm:h-32">
              <img
                src="/affinity-photo-app-icon-purple-pink-gradient.jpg"
                alt="Affinity Photo"
                className="w-full h-full rounded-[25%] shadow-lg"
              />
            </div>
            <div className="absolute bottom-32 left-[15%] w-20 h-20 sm:w-24 sm:h-24">
              <img
                src="/slack-messaging-app-icon-colorful-hash.jpg"
                alt="Slack"
                className="w-full h-full rounded-[22%] shadow-lg"
              />
            </div>
            <div className="absolute bottom-24 right-[20%] w-24 h-24 sm:w-28 sm:h-28">
              <img
                src="/trello-project-management-icon-blue.jpg"
                alt="Trello"
                className="w-full h-full rounded-[24%] shadow-lg"
              />
            </div>

            {/* Center Text Content */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-full px-4">
              <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold mb-6 leading-tight">
                <span className="text-[#0A84FF]">macOS.</span>
                <br />
                <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">
                  Нека програмите
                  <br />
                  ти полетят.
                </span>
              </h2>
            </div>
          </div>

          {/* Description Text */}
          <div className="text-center max-w-[980px] mx-auto">
            <p className="text-[21px] sm:text-[24px] text-[#1d1d1f] dark:text-[#f5f5f7] leading-relaxed">
              Next Station идва с невероятни вградени приложения, повърителност и сигурност, и функции за работа и
              забавление. А macOS
            </p>
          </div>
        </div>
      </section>

      {/* Nano-texture Glass & Camera Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Two Column Layout - Image and Text */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            {/* Left: Image */}
            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] overflow-hidden p-8">
              <img
                src="/two-people-looking-at-computer-screen-with-interio.jpg"
                alt="Next Station with nano-texture display"
                className="w-full h-auto rounded-lg"
              />
            </div>

            {/* Right: Text Content */}
            <div className="space-y-6">
              <p className="text-[21px] sm:text-[24px] text-[#1d1d1f] dark:text-[#f5f5f7] leading-relaxed">
                Next Station се предлага и с нова <strong>опция със стъкло с нанотекстура.</strong> Това намалява
                рефлективността и отблясъците, докато запазва невероятното качество на изображенията. Перфектен вариант
                за работни пространства с неподходяща осветеност – независимо дали си близо до прозореца, или работиш на
                ярка изкуствена светлина.
              </p>
            </div>
          </div>

          {/* Camera, Microphones, Speakers Section */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold mb-8 leading-tight">
              <span className="text-[#ff6b35]">Камера. Микрофони. Говорители.</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">
                Цялото внимание
                <br />е върху теб.
              </span>
            </h2>

            {/* Camera Info with Button */}
            <div className="flex flex-col items-center gap-4 mb-8">
              <button className="bg-[#0071e3] hover:bg-[#0077ED] text-white text-[17px] px-6 py-3 rounded-full transition-colors duration-200 flex items-center gap-2">
                Виж повече за камерата, микрофоните и говорителите
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>

            <p className="text-[17px] sm:text-[19px] text-[#86868b] max-w-[800px] mx-auto leading-relaxed">
              <strong className="text-[#1d1d1f] dark:text-[#f5f5f7]">12Мр Center Stage камерата</strong> ще постави под
              светлината на
            </p>
          </div>
        </div>
      </section>

      {/* Apple Intelligence Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header with Gradient Text */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold leading-tight">
              <span className="bg-gradient-to-r from-[#0A84FF] via-[#BF5AF2] via-[#FF2D55] to-[#FF9500] bg-clip-text text-transparent">
                Създаден за
              </span>
              <br />
              <span className="bg-gradient-to-r from-[#0A84FF] via-[#BF5AF2] to-[#FF2D55] bg-clip-text text-transparent">
                Apple Intelligence.
              </span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">AI, но различен.</span>
            </h2>
            <p className="text-[21px] sm:text-[24px] text-[#86868b] max-w-[980px] mx-auto leading-relaxed">
              Apple Intelligence е персоналната интелигентна система, която ти помага да пишеш, да се изразяваш и да
              отмяташ задачи без усилие. С уникална защита на поверителността, тя се грижи никой друг да няма достъп до
              данните ти. Дори Apple.¹
            </p>
          </div>

          {/* Two Cards Side by Side */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Left Card - Writing Tools */}
            <div className="bg-gradient-to-br from-[#ff6b6b] to-[#ee5a6f] rounded-[28px] overflow-hidden p-8 sm:p-12">
              <div className="mb-8">
                <h3 className="text-white text-[28px] sm:text-[32px] font-semibold mb-4 leading-tight">
                  Инструменти за писане. Apple Intelligence може да коригира твоя текст, да изготви различни версии,
                  докато намери идеалния тон и ритъм, и да обобщи избрания текст само с едно кликване.
                </h3>
              </div>
              <div className="flex justify-center">
                <img
                  src="/messaging-app-interface-showing-conversation-with-.jpg"
                  alt="Writing tools interface"
                  className="w-full max-w-[350px] h-auto rounded-lg shadow-2xl"
                />
              </div>
            </div>

            {/* Right Card - Photo Search */}
            <div className="bg-[#f5f0e8] dark:bg-[#2d2a26] rounded-[28px] overflow-hidden p-8 sm:p-12">
              <div className="mb-8">
                <h3 className="text-[#1d1d1f] dark:text-[#f5f5f7] text-[28px] sm:text-[32px] font-semibold mb-4 leading-tight">
                  Търсене на естествен език във Photos. Намирай снимки и видеа просто като опишеш какво търсиш.
                </h3>
              </div>
              <div className="flex justify-center">
                <img
                  src="/grid-of-6-cute-dog-photos-in-various-settings.jpg"
                  alt="Photo search results"
                  className="w-full max-w-[500px] h-auto rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy & Security Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Lock Icon */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <svg className="w-24 h-24 sm:w-32 sm:h-32" viewBox="0 0 100 100" fill="none">
                {/* Apple Logo */}
                <path
                  d="M50 10c-5 0-9 4-9 9 0 5 4 9 9 9s9-4 9-9c0-5-4-9-9-9zm0 0c0-3-2-5-5-5"
                  fill="#1d1d1f"
                  className="dark:fill-[#f5f5f7]"
                />
                <path
                  d="M35 35c-8 0-15 7-15 15v25c0 8 7 15 15 15h30c8 0 15-7 15-15V50c0-8-7-15-15-15H35z"
                  fill="#1d1d1f"
                  className="dark:fill-[#f5f5f7]"
                />
                {/* Lock Shackle */}
                <path
                  d="M35 35v-8c0-8 7-15 15-15s15 7 15 15v8"
                  stroke="#1d1d1f"
                  strokeWidth="4"
                  fill="none"
                  className="dark:stroke-[#f5f5f7]"
                />
              </svg>
            </div>
          </div>

          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold mb-6 leading-tight">
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">С голямата сила идва</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">и голямата </span>
              <span className="bg-gradient-to-r from-[#0A84FF] via-[#BF5AF2] to-[#FF2D55] bg-clip-text text-transparent">
                сигурност.
              </span>
            </h2>
          </div>

          {/* Two Column Text Layout */}
          <div className="grid md:grid-cols-2 gap-12 mb-16 max-w-[980px] mx-auto">
            <div>
              <p className="text-[17px] sm:text-[19px] text-[#86868b] leading-relaxed">
                Apple Intelligence е създадена да пази поверителността ти на всяка крачка. Тя е вградена в ядрото на
                твоя Mac чрез обработка вътре в устройството. Така че знае личната ти информация, без да я събира.
              </p>
            </div>
            <div>
              <p className="text-[17px] sm:text-[19px] text-[#86868b] leading-relaxed">
                А с революционния Private Cloud Compute, Apple Intelligence може да се възползва от по-големи,
                свръхбързи модели, задвижвани от Apple silicon, за да обработва по-сложни задачи, като същевременно пази
                личните ти данни.
              </p>
            </div>
          </div>

          {/* Large Hero Image */}
          <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] overflow-hidden p-8 sm:p-12">
            <div className="flex justify-center items-center">
              <img
                src="/laptop-computer-on-cozy-couch-with-cushions-warm-l.jpg"
                alt="Next Station in comfortable home setting"
                className="w-full h-auto max-w-[1000px] rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Magic Connections Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold leading-tight">
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Магични </span>
              <span className="text-[#c75b7a]">връзки.</span>
            </h2>
          </div>

          {/* Top Section - Magnetic Attraction */}
          <div className="bg-[#fce7f3] dark:bg-[#3d2832] rounded-[28px] overflow-hidden p-8 sm:p-12 mb-6">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left: Image */}
              <div className="flex justify-center">
                <img
                  src="/pink-next-station-computer-side-view-with-magnetic.jpg"
                  alt="Next Station magnetic connector"
                  className="w-full h-auto max-w-[500px]"
                />
              </div>

              {/* Right: Text */}
              <div className="space-y-4">
                <h3 className="text-[28px] sm:text-[32px] font-semibold leading-tight">
                  <span className="text-[#c75b7a]">Магнетично привличане.</span>{" "}
                  <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">
                    Магнитният захранващ конектор в съответстващ цвят пасва на мястото си без никакъв проблем.
                  </span>
                </h3>
              </div>
            </div>
          </div>

          {/* Bottom Section - Powerful Ports */}
          <div className="bg-gradient-to-br from-[#e879a6] to-[#c75b7a] rounded-[28px] overflow-hidden p-8 sm:p-12">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              {/* Left: Image */}
              <div className="flex justify-center">
                <img
                  src="/close-up-of-pink-computer-ports-thunderbolt-4-conn.jpg"
                  alt="Next Station ports"
                  className="w-full h-auto max-w-[600px]"
                />
              </div>

              {/* Right: Text */}
              <div>
                <p className="text-white text-[21px] sm:text-[24px] leading-relaxed">
                  <strong>Мощни портове. Повече възможности.</strong> Next Station вече е с до 4 Thunderbolt 4 порта –
                  за още повече опции за аксесоари и възможност за свързване бърз пренос на данни.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Station + iPhone Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold mb-6 leading-tight">
              <span className="text-[#32D74B]">Next Station + iPhone.</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Страхотна двойка.</span>
            </h2>
            <p className="text-[21px] sm:text-[24px] text-[#86868b] max-w-[980px] mx-auto leading-relaxed">
              Next Station пренася онова, което обичаш в iPhone, на великолепен 24-инчов екран. А когато ги ползваш
              заедно, са направо вълшебни. Обаждания и съобщения от твоя iPhone се появяват на Mac, за да не се налага
              да сменяш устройствата. И това не е всичко.
            </p>
          </div>

          {/* Large Product Image */}
          <div className="bg-gradient-to-br from-[#d4f4dd] to-[#a8e6cf] rounded-[28px] overflow-hidden p-8 sm:p-12">
            <div className="flex justify-center items-center min-h-[500px]">
              <img
                src="/next-station-computer-screen-showing-adopt-a-cat-p.jpg"
                alt="Next Station and iPhone working together"
                className="w-full h-auto max-w-[900px] rounded-lg"
              />
            </div>

            {/* Call to Action */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <p className="text-[17px] sm:text-[19px] text-[#1d1d1f] dark:text-[#f5f5f7] font-medium">
                Разбери повече за това как работят заедно Next Station и iPhone
              </p>
              <button className="bg-[#0071e3] hover:bg-[#0077ED] text-white w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-200">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Your First Mac Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="mb-12">
            <h2 className="text-[48px] sm:text-[64px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7]">
              Първият ти Mac?
            </h2>
          </div>

          {/* Three Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 - Favorite Programs */}
            <div className="bg-gradient-to-br from-[#7dd3a0] to-[#5fb87f] rounded-[28px] overflow-hidden p-8">
              <div className="mb-8">
                <img
                  src="/mac-dock-with-app-store-tooltip-showing-word-excel.jpg"
                  alt="Mac dock with apps"
                  className="w-full h-auto rounded-lg"
                />
              </div>
              <div>
                <p className="text-white text-[17px] sm:text-[19px] leading-relaxed">
                  <strong>Mac работи с любимите ти програми.</strong> От Microsoft 365 до Zoom – всичко работи свързано
                  бързо, включително много от любимите ти приложения за iPhone.
                </p>
              </div>
            </div>

            {/* Card 2 - Easy Setup */}
            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] overflow-hidden p-8">
              <div className="mb-8 flex justify-center">
                <img
                  src="/two-computer-monitors-with-green-checkmark-icon-mi.jpg"
                  alt="Migration Assistant"
                  className="w-full h-auto max-w-[350px]"
                />
              </div>
              <div>
                <p className="text-[#1d1d1f] dark:text-[#f5f5f7] text-[17px] sm:text-[19px] leading-relaxed">
                  <strong>Супер лесна настройка.</strong> С Migration Assistant лесно прехвърляш файлове и приложения от
                  старото си PC или Mac.
                </p>
              </div>
            </div>

            {/* Card 3 - Reliable */}
            <div className="bg-gradient-to-br from-[#5fb87f] to-[#4a9d6a] rounded-[28px] overflow-hidden p-8">
              <div className="mb-8 flex justify-center">
                <img
                  src="/green-next-station-computer-from-behind-showing-ap.jpg"
                  alt="Next Station reliability"
                  className="w-full h-auto max-w-[350px]"
                />
              </div>
              <div>
                <p className="text-white text-[17px] sm:text-[19px] leading-relaxed">
                  <strong>Mac е надежден.</strong> Next Station е изключително добре конструиран и готов да послужи
                  години. А с безплатните актуализации на macOS твоят Next Station ще ти служи години – безпроблемно и
                  сигурно.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trade-in Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold leading-tight mb-8">
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Сега е идеалният</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">момент за ъпгрейд.</span>
            </h2>

            {/* Device Selector */}
            <div className="flex flex-col items-center gap-4 mb-8">
              <label className="text-[17px] text-[#86868b] flex items-center gap-2">
                Избери сегашния си Next Station.
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" fill="none" />
                  <text x="10" y="14" fontSize="12" textAnchor="middle" fill="currentColor">
                    ?
                  </text>
                </svg>
              </label>
              <select className="bg-white dark:bg-[#1d1d1f] border border-[#d2d2d7] dark:border-[#424245] rounded-xl px-6 py-3 text-[17px] text-[#1d1d1f] dark:text-[#f5f5f7] min-w-[320px] cursor-pointer hover:border-[#0071e3] transition-colors">
                <option>21,5-инчов Next Station (Intel, 2019)</option>
                <option>27-инчов Next Station (Intel, 2020)</option>
                <option>24-инчов Next Station (M1, 2021)</option>
              </select>
            </div>

            <p className="text-[21px] sm:text-[24px] text-[#1d1d1f] dark:text-[#f5f5f7] font-semibold mb-12">
              Ето какво получаваш с новия Next Station с M4.
            </p>
          </div>

          {/* Three Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 - Display */}
            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] overflow-hidden relative">
              <div className="relative">
                <img src="/person-with-flowers-outdoor-portrait-vibrant-color.jpg" alt="Display quality showcase" className="w-full h-auto" />
                {/* Overlay Icon */}
                <div className="absolute top-8 left-8 w-16 h-16 bg-white/90 dark:bg-[#1d1d1f]/90 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <svg
                    className="w-10 h-10 text-[#1d1d1f] dark:text-[#f5f5f7]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <rect x="2" y="3" width="20" height="14" rx="2" strokeWidth="2" />
                    <path d="M8 21h8" strokeWidth="2" strokeLinecap="round" />
                    <path d="M12 17v4" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
                {/* Text Overlay */}
                <div className="absolute bottom-8 left-8 right-8">
                  <p className="text-white text-[24px] sm:text-[28px] font-semibold leading-tight drop-shadow-lg">
                    По-просторен 4,5K
                    <br />
                    Retina дисплей.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2 - NeXT Intelligence */}
            <div className="bg-gradient-to-br from-[#ffd1dc] via-[#e8d5f2] to-[#c9e4ff] rounded-[28px] overflow-hidden p-8 flex flex-col items-center justify-center min-h-[400px]">
              <div className="mb-6">
                <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none">
                  <circle cx="50" cy="50" r="8" fill="url(#grad1)" />
                  <circle cx="30" cy="35" r="6" fill="url(#grad2)" />
                  <circle cx="70" cy="35" r="6" fill="url(#grad3)" />
                  <circle cx="25" cy="60" r="5" fill="url(#grad4)" />
                  <circle cx="75" cy="60" r="5" fill="url(#grad5)" />
                  <circle cx="50" cy="75" r="7" fill="url(#grad6)" />
                  <path
                    d="M50 50 L30 35 M50 50 L70 35 M50 50 L25 60 M50 50 L75 60 M50 50 L50 75"
                    stroke="url(#grad7)"
                    strokeWidth="2"
                  />
                  <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF2D55" />
                      <stop offset="100%" stopColor="#BF5AF2" />
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0A84FF" />
                      <stop offset="100%" stopColor="#5E5CE6" />
                    </linearGradient>
                    <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#BF5AF2" />
                      <stop offset="100%" stopColor="#FF2D55" />
                    </linearGradient>
                    <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#32D74B" />
                      <stop offset="100%" stopColor="#0A84FF" />
                    </linearGradient>
                    <linearGradient id="grad5" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FF9500" />
                      <stop offset="100%" stopColor="#FF2D55" />
                    </linearGradient>
                    <linearGradient id="grad6" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFD60A" />
                      <stop offset="100%" stopColor="#FF9500" />
                    </linearGradient>
                    <linearGradient id="grad7" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#0A84FF" />
                      <stop offset="50%" stopColor="#BF5AF2" />
                      <stop offset="100%" stopColor="#FF2D55" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <h3 className="text-[#1d1d1f] dark:text-[#f5f5f7] text-[24px] sm:text-[28px] font-semibold text-center">
                Създаден
                <br />
                за NeXT Intelligence.
              </h3>
            </div>

            {/* Card 3 - Performance */}
            <div className="bg-[#f5f5f7] dark:bg-[#1d1d1f] rounded-[28px] overflow-hidden relative">
              <div className="relative">
                <img src="/underwater-vegetables-colorful-artistic-food-photo.jpg" alt="Performance showcase" className="w-full h-auto" />
                {/* Lightning Icon Overlay */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <svg className="w-24 h-24 text-white drop-shadow-2xl" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13 2L3 14h8l-1 8 10-12h-8l1-8z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold leading-tight mb-8">
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Създаден</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">да промени нещата.</span>
            </h2>
            <p className="text-[17px] sm:text-[19px] text-[#86868b] max-w-[980px] mx-auto leading-relaxed">
              Това, което е важно за теб, е важно и за NeXT. От използването на повече рециклирано съдържание, което
              намалява въздействието върху околната среда. През личната защита, която ти дава по-голям контрол над
              собствените данни. До създаването на вградени функции, с които Mac е достъпен за всички.
            </p>
          </div>

          {/* Three Columns with Icons */}
          <div className="grid md:grid-cols-3 gap-12">
            {/* Column 1 - Environment */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6">
                <svg className="w-16 h-16 text-[#32D74B]" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8z" />
                  <path d="M12 6c-1.1 0-2 .9-2 2v8c0 1.1.9 2 2 2s2-.9 2-2V8c0-1.1-.9-2-2-2z" />
                  <ellipse cx="12" cy="12" rx="6" ry="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
                </svg>
              </div>
              <h3 className="text-[21px] sm:text-[24px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">
                По-малък отпечатък.
              </h3>
              <p className="text-[17px] text-[#86868b] leading-relaxed">
                Всеки продукт на NeXT е проектиран така, че да намалява въздействието върху планетата, без да се прави
                компромис с ефективността, силата или материалите.
              </p>
            </div>

            {/* Column 2 - Privacy */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6">
                <svg className="w-16 h-16 text-[#1d1d1f] dark:text-[#f5f5f7]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L4 6v6c0 5.5 3.8 10.7 8 12 4.2-1.3 8-6.5 8-12V6l-8-4zm0 2.2l6 3V12c0 4.5-3.1 8.8-6 10-2.9-1.2-6-5.5-6-10V7.2l6-3z" />
                  <path d="M12 8c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
                  <path d="M10 11h4v2h-4z" />
                </svg>
              </div>
              <h3 className="text-[21px] sm:text-[24px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">
                Поверителността е фундаментално човешко право.
              </h3>
              <p className="text-[17px] text-[#86868b] leading-relaxed">
                Ето защо проектираме нашите продукти и услуги да я пазим.
              </p>
            </div>

            {/* Column 3 - Accessibility */}
            <div className="flex flex-col items-center text-center">
              <div className="mb-6">
                <svg className="w-16 h-16 text-[#0A84FF]" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                  <circle cx="12" cy="8" r="2" />
                  <path d="M12 11c-2.2 0-4 1.8-4 4v5h2v-5c0-1.1.9-2 2-2s2 .9 2 2v5h2v-5c0-2.2-1.8-4-4-4z" />
                  <path d="M8 13l-2 2m12-2l2 2" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-[21px] sm:text-[24px] font-semibold text-[#1d1d1f] dark:text-[#f5f5f7] mb-4">
                Най-добрите технологии работят за всички.
              </h3>
              <p className="text-[17px] text-[#86868b] leading-relaxed">
                Ето защо продуктите и услугите ни са{" "}
                <strong className="text-[#1d1d1f] dark:text-[#f5f5f7]">инклузивни поначало.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Accessories Section */}
      <section className="bg-white dark:bg-[#000000] py-16 px-4">
        <div className="max-w-[1200px] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-[48px] sm:text-[64px] md:text-[80px] font-semibold leading-tight mb-8">
              <span className="text-[#0A84FF]">Аксесоари.</span>
              <br />
              <span className="text-[#1d1d1f] dark:text-[#f5f5f7]">Разкраси бюрото си.</span>
            </h2>
            <p className="text-[21px] sm:text-[24px] text-[#86868b] max-w-[980px] mx-auto leading-relaxed">
              Next Station се предлага с клавиатура и мишка или тракпад в съответстващ цвят – сега с USB-C портове, за
              да зареждаш всичките си устройства само с един кабел. С Magic Mouse и Magic Trackpad навигацията е удобна
              и интуитивна. А с Magic Keyboard с Touch ID лесно и сигурно отключваш своя Next Station, сменяш
              потребители, използваш Apple Pay и сваляш приложения.²
            </p>
          </div>

          {/* Large Hero Image */}
          <div className="bg-gradient-to-br from-[#e3f2fd] to-[#bbdefb] rounded-[28px] overflow-hidden p-8 sm:p-12">
            <div className="flex justify-center items-center">
              <img
                src="/blue-computer-keyboard-mouse-trackpad-from-above-t.jpg"
                alt="Next Station accessories - keyboard, mouse, and trackpad"
                className="w-full h-auto max-w-[1000px]"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
