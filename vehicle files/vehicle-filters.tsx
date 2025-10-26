"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { X } from "lucide-react"

export function VehicleFilters() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [make, setMake] = useState(searchParams.get("make") || "")
  const [model, setModel] = useState(searchParams.get("model") || "")
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "")
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "")
  const [minYear, setMinYear] = useState(searchParams.get("minYear") || "")
  const [maxYear, setMaxYear] = useState(searchParams.get("maxYear") || "")
  const [fuelType, setFuelType] = useState(searchParams.get("fuelType") || "")
  const [transmission, setTransmission] = useState(searchParams.get("transmission") || "")
  const [bodyStyle, setBodyStyle] = useState(searchParams.get("bodyStyle") || "")
  const [maxMileage, setMaxMileage] = useState(searchParams.get("maxMileage") || "")

  const applyFilters = () => {
    const params = new URLSearchParams()
    if (make) params.set("make", make)
    if (model) params.set("model", model)
    if (minPrice) params.set("minPrice", minPrice)
    if (maxPrice) params.set("maxPrice", maxPrice)
    if (minYear) params.set("minYear", minYear)
    if (maxYear) params.set("maxYear", maxYear)
    if (fuelType) params.set("fuelType", fuelType)
    if (transmission) params.set("transmission", transmission)
    if (bodyStyle) params.set("bodyStyle", bodyStyle)
    if (maxMileage) params.set("maxMileage", maxMileage)

    router.push(`/inventory?${params.toString()}`)
  }

  const clearFilters = () => {
    setMake("")
    setModel("")
    setMinPrice("")
    setMaxPrice("")
    setMinYear("")
    setMaxYear("")
    setFuelType("")
    setTransmission("")
    setBodyStyle("")
    setMaxMileage("")
    router.push("/inventory")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Filter Vehicles</span>
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            <X className="h-4 w-4 mr-2" />
            Clear
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="make">Make</Label>
          <Input id="make" placeholder="e.g. BMW" value={make} onChange={(e) => setMake(e.target.value)} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="model">Model</Label>
          <Input id="model" placeholder="e.g. 3 Series" value={model} onChange={(e) => setModel(e.target.value)} />
        </div>

        <div className="space-y-2">
          <Label>Price Range</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input placeholder="Min" type="number" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
            <Input placeholder="Max" type="number" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Year Range</Label>
          <div className="grid grid-cols-2 gap-2">
            <Input placeholder="Min" type="number" value={minYear} onChange={(e) => setMinYear(e.target.value)} />
            <Input placeholder="Max" type="number" value={maxYear} onChange={(e) => setMaxYear(e.target.value)} />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxMileage">Max Mileage</Label>
          <Input
            id="maxMileage"
            placeholder="e.g. 50000"
            type="number"
            value={maxMileage}
            onChange={(e) => setMaxMileage(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="fuelType">Fuel Type</Label>
          <Select value={fuelType} onValueChange={setFuelType}>
            <SelectTrigger id="fuelType">
              <SelectValue placeholder="Select fuel type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="PETROL">Petrol</SelectItem>
              <SelectItem value="DIESEL">Diesel</SelectItem>
              <SelectItem value="ELECTRIC">Electric</SelectItem>
              <SelectItem value="HYBRID">Hybrid</SelectItem>
              <SelectItem value="PLUG_IN_HYBRID">Plug-in Hybrid</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="transmission">Transmission</Label>
          <Select value={transmission} onValueChange={setTransmission}>
            <SelectTrigger id="transmission">
              <SelectValue placeholder="Select transmission" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="MANUAL">Manual</SelectItem>
              <SelectItem value="AUTOMATIC">Automatic</SelectItem>
              <SelectItem value="SEMI_AUTOMATIC">Semi-Automatic</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bodyStyle">Body Style</Label>
          <Select value={bodyStyle} onValueChange={setBodyStyle}>
            <SelectTrigger id="bodyStyle">
              <SelectValue placeholder="Select body style" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SEDAN">Sedan</SelectItem>
              <SelectItem value="HATCHBACK">Hatchback</SelectItem>
              <SelectItem value="SUV">SUV</SelectItem>
              <SelectItem value="COUPE">Coupe</SelectItem>
              <SelectItem value="CONVERTIBLE">Convertible</SelectItem>
              <SelectItem value="ESTATE">Estate</SelectItem>
              <SelectItem value="VAN">Van</SelectItem>
              <SelectItem value="PICKUP">Pickup</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button onClick={applyFilters} className="w-full">
          Apply Filters
        </Button>
      </CardContent>
    </Card>
  )
}
