"use client"

import { useState, useEffect, useRef } from "react"
import Navigation from "@/components/navigation"
import AppleFooter from "@/components/apple-footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChevronLeft, Search, Send, Phone } from "lucide-react"
import Link from "next/link"

// OpenLayers imports
import "ol/ol.css"
import { Map } from "ol"
import { View } from "ol"
import { Tile as TileLayer } from "ol/layer"
import { OSM } from "ol/source"
import { Vector as VectorLayer } from "ol/layer"
import { Vector as VectorSource } from "ol/source"
import { Feature } from "ol"
import { Point } from "ol/geom"
import { fromLonLat } from "ol/proj"
import { Style, Icon } from "ol/style"

interface ServiceLocation {
  id: number
  name: string
  address: string
  city: string
  postalCode: string
  distance: string
  services: string[]
  location: {
    latitude: number
    longitude: number
  }
}

const mockLocations: ServiceLocation[] = [
  {
    id: 1,
    name: "ISTYLE - Serdika",
    address: "бул. Ситняково 48, Сердика Център София, Етаж 0",
    city: "София",
    postalCode: "1505",
    distance: "2.6 км",
    services: ["iPhone", "Mac", "iPad", "Watch", "Bulgare TV", "iPod", "Beats", "AirPods"],
    location: {
      latitude: 42.6977,
      longitude: 23.3219,
    },
  },
  {
    id: 2,
    name: "СРАЧКО СЕРВИЗ ООД",
    address: "ул. Коста Лулчев 58А",
    city: "София",
    postalCode: "1574",
    distance: "4.0 км",
    services: ["iPhone", "Mac", "iPad", "Watch", "Bulgare TV", "iPod", "Beats", "AirPods"],
    location: {
      latitude: 42.6845,
      longitude: 23.3105,
    },
  },
  {
    id: 3,
    name: "ОПА Услуги",
    address: "ул. Лъчезар Станчев 5",
    city: "София",
    postalCode: "1756",
    distance: "4.4 км",
    services: ["iPhone", "Mac", "iPad", "Watch", "Bulgare TV", "iPod", "Beats", "AirPods"],
    location: {
      latitude: 42.6734,
      longitude: 23.3547,
    },
  },
  {
    id: 4,
    name: "iStation",
    address: "бул. Александър Малинов 51, Метро Сити Шопинг Център София Приземен Етаж",
    city: "София",
    postalCode: "1712",
    distance: "7.1 км",
    services: ["iPhone", "Mac", "iPad", "Watch", "Bulgare TV", "iPod", "Beats", "AirPods"],
    location: {
      latitude: 42.6506,
      longitude: 23.3806,
    },
  },
]

export default function LocationsPage() {
  const [location, setLocation] = useState("София")
  const [selectedProduct, setSelectedProduct] = useState("iPhone")
  const [selectedCarrier, setSelectedCarrier] = useState("Без договор")
  const [filteredLocations, setFilteredLocations] = useState<ServiceLocation[]>(mockLocations)

  const mapRef = useRef<HTMLDivElement>(null)
  const olMap = useRef<Map | null>(null)
  const vectorSource = useRef<VectorSource | null>(null)

  const handleSearch = () => {
    setFilteredLocations(mockLocations)
  }

  const handleReset = () => {
    setLocation("")
    setSelectedProduct("iPhone")
    setSelectedCarrier("Без договор")
    setFilteredLocations(mockLocations)
  }

  // Initialize map
  useEffect(() => {
    if (!mapRef.current) return

    vectorSource.current = new VectorSource()

    const vectorLayer = new VectorLayer({
      source: vectorSource.current,
      style: (feature) => {
        const locationNumber = feature.get("locationNumber")
        return new Style({
          image: new Icon({
            anchor: [0.5, 1],
            src:
              "data:image/svg+xml;utf8," +
              encodeURIComponent(`
              <svg width="32" height="40" viewBox="0 0 32 40" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 0C7.163 0 0 7.163 0 16c0 16 16 24 16 24s16-8 16-24C32 7.163 24.837 0 16 0z" fill="#0071e3"/>
                <circle cx="16" cy="16" r="10" fill="white"/>
                <text x="16" y="21" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="12" fontWeight="bold" fill="#0071e3">${locationNumber}</text>
              </svg>
            `),
            scale: 1,
          }),
        })
      },
    })

    olMap.current = new Map({
      target: mapRef.current,
      layers: [
        new TileLayer({
          source: new OSM(),
        }),
        vectorLayer,
      ],
      view: new View({
        center: fromLonLat([23.3219, 42.6977]), // Sofia center
        zoom: 12,
      }),
      controls: [], // Remove default controls for cleaner look
    })

    return () => {
      if (olMap.current) {
        olMap.current.setTarget(undefined)
        olMap.current = null
      }
    }
  }, [])

  // Update map features when locations change
  useEffect(() => {
    if (olMap.current && vectorSource.current) {
      vectorSource.current.clear()

      filteredLocations.forEach((location, index) => {
        if (location.location && location.location.latitude && location.location.longitude) {
          const feature = new Feature({
            geometry: new Point(fromLonLat([location.location.longitude, location.location.latitude])),
            locationNumber: index + 1,
            locationData: location,
          })
          vectorSource.current!.addFeature(feature)
        }
      })

      // Fit map to show all locations
      if (vectorSource.current.getFeatures().length > 0) {
        const extent = vectorSource.current.getExtent()
        olMap.current.getView().fit(extent, {
          padding: [50, 50, 50, 50],
          duration: 1000,
          maxZoom: 14,
        })
      }
    }
  }, [filteredLocations])

  return (
    <div className="min-h-screen bg-[#f5f5f7]">
      <Navigation />

      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-[48px] font-semibold text-[#1d1d1f] mb-8 tracking-tight">Намерете Местоположения</h1>

            <div className="mb-8">
              <h2 className="text-[32px] font-semibold text-[#1d1d1f] mb-3 tracking-tight">Обслужване и Поддръжка</h2>
              <p className="text-[19px] text-[#86868b] leading-relaxed">
                Магазини на Bulgare, оторизирани сервизни доставчици на Bulgare и онлайн поддръжка
              </p>
            </div>

            <Link href="/" className="inline-flex items-center text-[17px] text-[#0071e3] hover:underline">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Обратно към Начало
            </Link>
          </div>

          {/* Search Form */}
          <div className="max-w-md mx-auto mb-12">
            <div className="space-y-4">
              {/* Location Input */}
              <div className="relative">
                <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#86868b]">
                  <Search className="w-5 h-5" />
                </div>
                <Input
                  type="text"
                  placeholder="Въведете местоположение, град или пощенски код"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="pl-12 pr-12 h-[44px] text-[17px] border-[#d2d2d7] rounded-lg bg-white focus:border-[#0071e3] focus:ring-1 focus:ring-[#0071e3]"
                />
                <button className="absolute right-4 top-1/2 transform -translate-y-1/2 text-[#0071e3]">
                  <Send className="w-5 h-5" />
                </button>
              </div>

              {/* Product Selector */}
              <div className="flex items-center justify-between p-4 bg-white border border-[#d2d2d7] rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 flex items-center justify-center">
                    <Phone className="w-4 h-4 text-[#86868b]" />
                  </div>
                  <div>
                    <p className="text-[12px] text-[#86868b] mb-1">Изберете продукт</p>
                    <p className="text-[17px] font-medium text-[#1d1d1f]">{selectedProduct}</p>
                  </div>
                </div>
                <Button variant="ghost" className="text-[17px] text-[#0071e3] hover:underline p-0 h-auto">
                  Промени
                </Button>
              </div>

              {/* Carrier Selector */}
              <div className="flex items-center space-x-3 p-4 bg-white border border-[#d2d2d7] rounded-lg">
                <div className="w-6 h-6 flex items-center justify-center">
                  <div className="w-3 h-3 bg-[#86868b] rounded-full"></div>
                </div>
                <div className="flex-1">
                  <p className="text-[12px] text-[#86868b] mb-2">Изберете оператори</p>
                  <Select value={selectedCarrier} onValueChange={setSelectedCarrier}>
                    <SelectTrigger className="w-full border-none p-0 h-auto text-[17px] font-medium text-[#1d1d1f]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Без договор">Без договор</SelectItem>
                      <SelectItem value="Vivacom">Vivacom</SelectItem>
                      <SelectItem value="A1">A1</SelectItem>
                      <SelectItem value="Telenor">Telenor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="flex-1 h-[44px] text-[17px] bg-[#e8e8ed] border-[#e8e8ed] text-[#1d1d1f] hover:bg-[#d1d1d6] rounded-full"
                >
                  Нулиране
                </Button>
                <Button
                  onClick={handleSearch}
                  className="flex-1 h-[44px] text-[17px] bg-[#0071e3] hover:bg-[#0077ed] text-white rounded-full"
                >
                  Търсене
                </Button>
              </div>
            </div>
          </div>

          {/* Notice */}
          <div className="max-w-4xl mx-auto mb-8">
            <p className="text-[14px] text-[#86868b] text-center leading-relaxed">
              Забележка: Наличността на текущия доставчик на услуги може да е ограничена. Преди посещение, свържете се с
              доставчика, за да проверите работното му време.
            </p>
          </div>

          {/* Results */}
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[21px] font-medium text-[#1d1d1f]">
                {filteredLocations.length} {selectedProduct} сервизни местоположения близо до {location}
              </h3>
              <Button variant="ghost" className="text-[17px] text-[#0071e3] hover:underline p-0 h-auto">
                Филтри
              </Button>
            </div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Locations List */}
              <div className="space-y-6">
                {filteredLocations.map((location, index) => (
                  <div key={location.id} className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-[#0071e3] text-white rounded-full flex items-center justify-center font-semibold text-[15px] flex-shrink-0 mt-1">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[19px] font-semibold text-[#1d1d1f] mb-2">{location.name}</h4>
                      <div className="text-[17px] text-[#86868b] mb-3 leading-relaxed">
                        <p>{location.address}</p>
                        <p>
                          {location.city}, {location.postalCode}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {location.services.map((service, idx) => (
                          <span key={service}>
                            <span className="text-[14px] text-[#86868b]">{service}</span>
                            {idx < location.services.length - 1 && (
                              <span className="text-[14px] text-[#86868b] mx-1">•</span>
                            )}
                          </span>
                        ))}
                      </div>

                      <p className="text-[17px] font-medium text-[#1d1d1f]">{location.distance}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Map */}
              <div className="lg:sticky lg:top-8">
                <div className="bg-[#f5f5f7] rounded-lg h-96 lg:h-[500px] relative overflow-hidden">
                  <div id="locations-map" ref={mapRef} className="w-full h-full rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <AppleFooter />
    </div>
  )
}
