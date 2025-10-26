import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Gauge, Fuel, Cog, Shield } from "lucide-react"

export interface Vehicle {
  id: string
  make: string
  model: string
  year: number
  price: number
  mileage: number
  fuelType: string
  transmission: string
  bodyStyle: string
  color: string
  doors: number
  seats: number
  engineSize: number | null
  power: number | null
  description: string
  features: string[]
  images: string[]
  mainImage: string
  vin: string | null
  registrationNumber: string | null
  previousOwners: number | null
  motExpiry: Date | null // changed from string | null to Date | null
  hpiChecked: boolean
  warrantyMonths: number | null // changed from string | null to number | null
  condition: string
  status: string
  featured: boolean
  views: number
  createdAt: Date // change from string to Date
  updatedAt: Date // change from string to Date
}

export function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-64">
        <Image
          src={vehicle.mainImage || "/placeholder.svg"}
          alt={`${vehicle.make} ${vehicle.model}`}
          fill
          className="object-cover"
        />
        {vehicle.hpiChecked && <Badge className="absolute top-4 left-4 bg-green-600">HPI Checked</Badge>}
        {vehicle.warrantyMonths && (
          <Badge className="absolute top-4 right-4 bg-blue-600">
            <Shield className="h-3 w-3 mr-1" />
            {vehicle.warrantyMonths}mo Warranty
          </Badge>
        )}
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-bold mb-2">
          {vehicle.make} {vehicle.model}
        </h3>
        <p className="text-2xl font-bold text-primary mb-4">£{vehicle.price.toLocaleString()}</p>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>{vehicle.year}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-muted-foreground" />
            <span>{vehicle.mileage.toLocaleString()} mi</span>
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="h-4 w-4 text-muted-foreground" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-2">
            <Cog className="h-4 w-4 text-muted-foreground" />
            <span>{vehicle.transmission}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-2">
        <Button asChild className="flex-1">
          <Link href={`/inventory/${vehicle.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
