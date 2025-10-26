"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { VehicleForm } from "./vehicle-form"
import { Plus } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { vehicleService } from "@/lib/api/vehicles"

interface AddVehicleDialogProps {
  onVehicleAdded: (vehicle: any) => void
  children?: React.ReactNode
}

export function AddVehicleDialog({ onVehicleAdded, children }: AddVehicleDialogProps) {
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (formData: any) => {
    setIsLoading(true)
    try {
      const newVehicle = await vehicleService.createVehicle(formData)
      onVehicleAdded(newVehicle)
      setOpen(false)

      toast({
        title: "✅ Vehicle Created Successfully",
        description: "New vehicle has been added to inventory.",
      })
    } catch (error) {
      console.error("Error creating vehicle:", error)
      toast({
        title: "❌ Error Creating Vehicle",
        description: error instanceof Error ? error.message : "There was a problem creating the vehicle.",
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
        {children || (
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Vehicle
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-4xl h-[95vh] flex flex-col w-[95vw] sm:w-full">
        <DialogHeader className="flex-shrink-0">
          <DialogTitle className="text-xl font-bold">Add New Vehicle</DialogTitle>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto mt-4 pr-2 -mr-2 dialog-scroll-area">
          <div className="pr-2">
            <VehicleForm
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