"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AddVehicleDialog } from "@/components/admin/add-vehicle-dialog"
import { EditVehicleDialog } from "@/components/admin/edit-vehicle-dialog"
import { DeleteVehicleDialog } from "@/components/admin/delete-vehicle-dialog"
import { useToast } from "@/components/ui/use-toast"
import { vehicleService } from "@/lib/api/vehicles"

export default function AdminVehiclesPage() {
  const [vehicles, setVehicles] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const { toast } = useToast()

  useEffect(() => {
    loadVehicles()
  }, [])

  const loadVehicles = async () => {
    try {
      setIsLoading(true)
      const data = await vehicleService.getAllVehicles()
      setVehicles(data.vehicles || [])
    } catch (error) {
      console.error('Error loading vehicles:', error)
      toast({
        title: "❌ Error Loading Vehicles",
        description: "Failed to load vehicles from server.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleVehicleAdded = (newVehicle: any) => {
    setVehicles(prev => [newVehicle, ...prev])
    toast({
      title: "✅ Vehicle Added Successfully",
      description: `${newVehicle.make} ${newVehicle.model} has been added to inventory.`,
    })
  }

  const handleVehicleUpdated = (updatedVehicle: any) => {
    setVehicles(prev =>
      prev.map(vehicle =>
        vehicle.id === updatedVehicle.id ? updatedVehicle : vehicle
      )
    )
    toast({
      title: "✅ Vehicle Updated Successfully",
      description: `Changes to ${updatedVehicle.make} ${updatedVehicle.model} have been saved.`,
    })
  }

  const handleVehicleDeleted = (vehicleId: string) => {
    const deletedVehicle = vehicles.find(v => v.id === vehicleId)
    setVehicles(prev => prev.filter(vehicle => vehicle.id !== vehicleId))

    if (deletedVehicle) {
      toast({
        title: "🗑️ Vehicle Deleted Successfully",
        description: `${deletedVehicle.make} ${deletedVehicle.model} has been removed from inventory.`,
      })
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Vehicle Management</h2>
            <p className="text-muted-foreground">Manage your vehicle inventory and information</p>
          </div>
          <Button disabled>
            Loading...
          </Button>
        </div>
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Vehicle Management</h2>
          <p className="text-muted-foreground">Manage your vehicle inventory and information</p>
        </div>
        <AddVehicleDialog onVehicleAdded={handleVehicleAdded} />
      </div>

      <div className="grid gap-4">
        {vehicles.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground">No vehicles found in inventory.</p>
              <AddVehicleDialog onVehicleAdded={handleVehicleAdded}>
                <Button className="mt-4">Add First Vehicle</Button>
              </AddVehicleDialog>
            </CardContent>
          </Card>
        ) : (
          vehicles.map((vehicle) => (
            <Card key={vehicle.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex gap-6">
                  <div className="relative w-48 h-32 rounded-lg overflow-hidden shrink-0 border">
                    <Image
                      src={vehicle.mainImage || vehicle.images?.[0] || "/placeholder.svg"}
                      alt={`${vehicle.make} ${vehicle.model}`}
                      fill
                      className="object-cover"
                    />
                    {vehicle.featured && (
                      <Badge className="absolute top-2 left-2 bg-yellow-500">Featured</Badge>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold">
                          {vehicle.make} {vehicle.model}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {vehicle.year} • {vehicle.mileage.toLocaleString()} miles • {vehicle.fuelType}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary">${vehicle.price.toLocaleString()}</p>
                        <Badge
                          variant={
                            vehicle.status === "AVAILABLE" ? "default" :
                              vehicle.status === "RESERVED" ? "secondary" : "destructive"
                          }
                        >
                          {vehicle.status === "AVAILABLE" ? "Available" :
                            vehicle.status === "RESERVED" ? "Reserved" : "Sold"}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {vehicle.featured && <Badge variant="outline">Featured</Badge>}
                      {vehicle.hpiChecked && <Badge variant="outline">HPI Checked</Badge>}
                      {vehicle.warrantyMonths && <Badge variant="outline">{vehicle.warrantyMonths}mo Warranty</Badge>}
                      <Badge variant="secondary">{vehicle.condition}</Badge>
                    </div>
                    <div className="flex gap-2">
                      <EditVehicleDialog
                        vehicle={vehicle}
                        onVehicleUpdated={handleVehicleUpdated}
                      />
                      <DeleteVehicleDialog
                        vehicle={vehicle}
                        onVehicleDeleted={handleVehicleDeleted}
                      />
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/inventory/${vehicle.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}