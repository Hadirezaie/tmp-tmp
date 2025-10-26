"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { VehicleForm } from "./vehicle-form"
import { Edit } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { vehicleService } from "@/lib/api/vehicles"

interface EditVehicleDialogProps {
  vehicle: any
  onVehicleUpdated: (vehicle: any) => void
}

export function EditVehicleDialog({ vehicle, onVehicleUpdated }: EditVehicleDialogProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (formData: any) => {
    setIsLoading(true)
    try {
      const updatedVehicle = await vehicleService.updateVehicle(vehicle.id, formData)
      onVehicleUpdated(updatedVehicle)
      setOpen(false)

      toast({
        title: "✅ Vehicle Updated Successfully",
        description: "Changes have been saved successfully.",
      })
    } catch (error) {
      console.error("Error updating vehicle:", error)
      toast({
        title: "❌ Error Updating Vehicle",
        description: error instanceof Error ? error.message : "There was a problem updating the vehicle.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Edit className="mr-2 h-4 w-4" />
          Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[95vh] flex flex-col w-[95vw] sm:w-full">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="text-xl font-bold">Edit Vehicle</DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto mt-4 pr-2 -mr-2 dialog-scroll-area">
          <div className="pr-2">
            <VehicleForm
              initialData={vehicle}
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              isLoading={isLoading}
            />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}