export default function BackToSchoolSection() {
  return (
    <section className="w-full py-8 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-auto lg:h-96">
          {/* Left large card */}
          <div className="lg:col-span-1 relative rounded-lg overflow-hidden bg-gradient-to-br from-blue-500 to-orange-400 min-h-64 lg:min-h-full">
            <img
              src="/placeholder.svg?height=400&width=600"
              alt="Деца с училищна мода"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-20"></div>
            <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
              <div>
                <p className="text-sm font-bold mb-2">Wonder Nation & повече</p>
                <h2 className="text-2xl lg:text-3xl font-black leading-tight mb-4">
                  Обратно в<br />
                  училище
                  <br />
                  мода
                </h2>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-sm mb-1">От</p>
                  <p className="text-3xl font-black">4лв</p>
                </div>
                <button className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors">
                  Пазарувай сега
                </button>
              </div>
            </div>
          </div>

          {/* Middle grid */}
          <div className="lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            {/* Top backpacks card */}
            <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-orange-200 to-orange-300 min-h-32 lg:min-h-44">
              <img
                src="/placeholder.svg?height=200&width=400"
                alt="Цветни училищни раници"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black bg-opacity-10"></div>
              <div className="absolute inset-0 p-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-black text-blue-900 mb-1">Тонове раници от 5лв</h3>
                  <button className="text-blue-700 underline font-bold text-sm hover:text-blue-900">
                    Пазарувай сега
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom row - uniforms and graphic tees */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
              {/* Uniforms card */}
              <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300 min-h-32 lg:min-h-44">
                <img
                  src="/placeholder.svg?height=200&width=200"
                  alt="Деца в училищни униформи"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-10"></div>
                <div className="absolute inset-0 p-3 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-black text-blue-900 mb-1">Стилни униформи от 4лв</h3>
                    <button className="text-blue-700 underline font-bold text-xs hover:text-blue-900">
                      Пазарувай сега
                    </button>
                  </div>
                </div>
              </div>

              {/* Graphic tees card */}
              <div className="relative rounded-lg overflow-hidden bg-gradient-to-br from-green-400 to-green-600 min-h-32 lg:min-h-44">
                <img
                  src="/placeholder.svg?height=200&width=200"
                  alt="Деца с графични тениски"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                <div className="absolute inset-0 p-3 flex flex-col justify-between text-white">
                  <div>
                    <h3 className="text-sm font-black mb-1">Любими графични тениски</h3>
                    <button className="text-white underline font-bold text-xs hover:text-gray-200">
                      Пазарувай сега
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right large card */}
          <div className="lg:col-span-1 relative rounded-lg overflow-hidden bg-gradient-to-br from-green-600 to-green-800 min-h-64 lg:min-h-full">
            <img
              src="/placeholder.svg?height=400&width=600"
              alt="Млади хора почиват на трева"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-30"></div>
            <div className="absolute inset-0 p-6 flex flex-col justify-between text-white">
              <div>
                <h2 className="text-2xl lg:text-3xl font-black leading-tight mb-4">
                  Визии за
                  <br />
                  кампус и<br />
                  извън него
                  <br />
                  от 10лв
                </h2>
              </div>
              <div className="flex justify-end">
                <button className="bg-white text-black px-6 py-2 rounded-full font-bold hover:bg-gray-100 transition-colors">
                  Пазарувай сега
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
