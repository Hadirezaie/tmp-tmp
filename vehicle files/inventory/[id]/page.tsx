// app/vehicles/[id]/page.tsx
import { notFound } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { ImageGallery } from "@/components/vehicle/image-gallery"
import { FinanceCalculator } from "@/components/vehicle/finance-calculator"
import { ReservationForm } from "@/components/vehicle/reservation-form"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { prisma } from "@/lib/prisma"
import {
  Calendar,
  Gauge,
  Fuel,
  Cog,
  Palette,
  DoorOpen,
  Users,
  Zap,
  Shield,
  FileCheck,
  CheckCircle,
  ChevronLeft,
} from "lucide-react"
import { Button } from "@/components/ui/button"

async function getVehicle(id: string) {
  try {
    const vehicle = await prisma.vehicle.findUnique({
      where: { id }
    })

    if (!vehicle) {
      return null
    }

    // افزایش تعداد بازدیدها
    await prisma.vehicle.update({
      where: { id },
      data: { views: { increment: 1 } }
    })

    return vehicle
  } catch (error) {
    console.error('Error fetching vehicle:', error)
    return null
  }
}

export default async function VehicleDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params
  const vehicle = await getVehicle(params.id)

  if (!vehicle) {
    notFound()
  }

  const specs = [
    { icon: Calendar, label: "Year", value: vehicle.year },
    { icon: Gauge, label: "Mileage", value: `${vehicle.mileage.toLocaleString()} miles` },
    { icon: Fuel, label: "Fuel Type", value: vehicle.fuelType.replace("_", " ") },
    { icon: Cog, label: "Transmission", value: vehicle.transmission },
    { icon: Palette, label: "Color", value: vehicle.color },
    { icon: DoorOpen, label: "Doors", value: vehicle.doors },
    { icon: Users, label: "Seats", value: vehicle.seats },
    { icon: Zap, label: "Engine", value: `${vehicle.engineSize}L ${vehicle.power}HP` },
  ]

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container py-8">
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/inventory">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Inventory
            </Link>
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <div>
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">
                      {vehicle.make} {vehicle.model}
                    </h1>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="secondary">{vehicle.condition.replace("_", " ")}</Badge>
                      {vehicle.hpiChecked && <Badge className="bg-green-600">HPI Checked</Badge>}
                      {vehicle.warrantyMonths && (
                        <Badge className="bg-blue-600">
                          <Shield className="h-3 w-3 mr-1" />
                          {vehicle.warrantyMonths} Month Warranty
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl md:text-4xl font-bold text-primary">£{vehicle.price.toLocaleString()}</p>
                  </div>
                </div>

                <ImageGallery images={vehicle.images} alt={`${vehicle.make} ${vehicle.model}`} />
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Vehicle Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {specs.map((spec, index) => {
                      const Icon = spec.icon
                      return (
                        <div key={index} className="flex flex-col items-center text-center p-4 rounded-lg bg-muted/50">
                          <Icon className="h-6 w-6 text-primary mb-2" />
                          <span className="text-sm text-muted-foreground mb-1">{spec.label}</span>
                          <span className="font-semibold">{spec.value}</span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Description</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{vehicle.description}</p>
                </CardContent>
              </Card>

              {vehicle.features && vehicle.features.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Key Features</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {vehicle.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader>
                  <CardTitle>Vehicle History</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-3">
                    <FileCheck className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">VIN Number</p>
                      <p className="text-muted-foreground">{vehicle.vin || "Not available"}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <FileCheck className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Registration</p>
                      <p className="text-muted-foreground">{vehicle.registrationNumber || "Not available"}</p>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <FileCheck className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="font-semibold">Previous Owners</p>
                      <p className="text-muted-foreground">{vehicle.previousOwners || "Not available"}</p>
                    </div>
                  </div>
                  {vehicle.motExpiry && (
                    <>
                      <Separator />
                      <div className="flex items-start gap-3">
                        <FileCheck className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold">MOT Status</p>
                          <p className="text-muted-foreground">
                            {vehicle.motStatus || "Valid"} - Expires{" "}
                            {vehicle.motExpiry.toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                  {vehicle.hpiChecked && (
                    <>
                      <Separator />
                      <div className="flex items-start gap-3">
                        <Shield className="h-5 w-5 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-semibold">HPI Check</p>
                          <p className="text-muted-foreground">
                            This vehicle has been HPI checked and is clear of any finance or insurance issues
                          </p>
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <ReservationForm vehicleId={vehicle.id} />
              <FinanceCalculator price={vehicle.price} />

              <Card>
                <CardHeader>
                  <CardTitle>Need Help?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Our team is here to help you find the perfect vehicle. Contact us for more information or to arrange
                    a viewing.
                  </p>
                  <div className="space-y-2 text-sm">
                    <p>
                      <strong>Phone:</strong>{" "}
                      <a href="tel:+441234567890" className="text-primary hover:underline">
                        01234 567890
                      </a>
                    </p>
                    <p>
                      <strong>Email:</strong>{" "}
                      <a href="mailto:info@newdaymotor.com" className="text-primary hover:underline">
                        info@newdaymotor.com
                      </a>
                    </p>
                  </div>
                  <Button variant="outline" className="w-full bg-transparent" asChild>
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}