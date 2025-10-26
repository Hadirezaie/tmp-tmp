"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Trash2 } from "lucide-react"
import { useToast } from "@/components/ui/use-toast"
import { vehicleService } from "@/lib/api/vehicles"

interface DeleteVehicleDialogProps {
  vehicle: any
  onVehicleDeleted: (vehicleId: string) => void
}

export function DeleteVehicleDialog({ vehicle, onVehicleDeleted }: DeleteVehicleDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleDelete = async () => {
    setIsLoading(true)
    try {
      await vehicleService.deleteVehicle(vehicle.id)
      onVehicleDeleted(vehicle.id)

      toast({
        title: "🗑️ Vehicle Deleted Successfully",
        description: "Vehicle has been removed from inventory.",
      })
    } catch (error) {
      console.error("Error deleting vehicle:", error)
      toast({
        title: "❌ Error Deleting Vehicle",
        description: error instanceof Error ? error.message : "There was a problem deleting the vehicle.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 hover:bg-red-50">
          <Trash2 className="mr-2 h-4 w-4" />
          Delete
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the vehicle{" "}
            <strong>{vehicle.make} {vehicle.model}</strong> and remove it from your inventory.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction
            onClick={handleDelete}
            disabled={isLoading}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isLoading ? "Deleting..." : "Delete Vehicle"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}