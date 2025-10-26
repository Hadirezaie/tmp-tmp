"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Plus } from "lucide-react"
import { ImageUpload } from "./image-upload"

interface VehicleFormData {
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
  engineSize: number
  power: number
  description: string
  features: string[]
  images: string[]
  mainImage: string
  vin: string
  registrationNumber: string
  previousOwners: number
  motExpiry: string
  hpiChecked: boolean
  warrantyMonths: number
  condition: string
  status: string
  featured: boolean
}

interface VehicleFormProps {
  initialData?: Partial<VehicleFormData>
  onSubmit: (data: VehicleFormData) => void
  onCancel: () => void
  isLoading?: boolean
}

const fuelTypes = ["PETROL", "DIESEL", "ELECTRIC", "HYBRID", "PLUG_IN_HYBRID"]
const transmissions = ["MANUAL", "AUTOMATIC", "SEMI_AUTOMATIC"]
const bodyStyles = ["SEDAN", "HATCHBACK", "SUV", "COUPE", "CONVERTIBLE", "ESTATE", "VAN", "PICKUP"]
const conditions = ["NEW", "USED", "CERTIFIED_PRE_OWNED"]
const statuses = ["AVAILABLE", "RESERVED", "SOLD"]

export function VehicleForm({ initialData, onSubmit, onCancel, isLoading }: VehicleFormProps) {
  const [formData, setFormData] = useState<VehicleFormData>({
    make: "",
    model: "",
    year: new Date().getFullYear(),
    price: 0,
    mileage: 0,
    fuelType: "PETROL",
    transmission: "MANUAL",
    bodyStyle: "SEDAN",
    color: "",
    doors: 4,
    seats: 5,
    engineSize: 0,
    power: 0,
    description: "",
    features: [],
    images: [],
    mainImage: "",
    vin: "",
    registrationNumber: "",
    previousOwners: 0,
    motExpiry: "",
    hpiChecked: false,
    warrantyMonths: 0,
    condition: "USED",
    status: "AVAILABLE",
    featured: false,
    ...initialData,
  })

  const [newFeature, setNewFeature] = useState("")
  const [newImage, setNewImage] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {}

    if (!formData.make.trim()) newErrors.make = "Make is required"
    if (!formData.model.trim()) newErrors.model = "Model is required"
    if (formData.year < 1900 || formData.year > new Date().getFullYear() + 1) newErrors.year = "Invalid year"
    if (formData.price <= 0) newErrors.price = "Price must be greater than 0"
    if (formData.mileage < 0) newErrors.mileage = "Mileage cannot be negative"
    if (!formData.color.trim()) newErrors.color = "Color is required"
    if (formData.doors <= 0) newErrors.doors = "Doors must be greater than 0"
    if (formData.seats <= 0) newErrors.seats = "Seats must be greater than 0"
    if (!formData.description.trim()) newErrors.description = "Description is required"
    if (formData.images.length === 0) newErrors.images = "At least one image is required"
    if (!formData.mainImage && formData.images.length > 0) newErrors.mainImage = "Please select a main image"

    if (formData.images.length === 0) {
      newErrors.images = "At least one image is required"
    }

    if (!formData.mainImage && formData.images.length > 0) {
      newErrors.mainImage = "Please select a main image"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field: keyof VehicleFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  const addFeature = () => {
    if (newFeature.trim() && !formData.features.includes(newFeature.trim())) {
      setFormData(prev => ({
        ...prev,
        features: [...prev.features, newFeature.trim()]
      }))
      setNewFeature("")
    }
  }

  const removeFeature = (feature: string) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.filter(f => f !== feature)
    }))
  }

  const addImage = () => {
    if (newImage.trim() && !formData.images.includes(newImage.trim())) {
      const updatedImages = [...formData.images, newImage.trim()]
      setFormData(prev => ({
        ...prev,
        images: updatedImages,
        mainImage: prev.mainImage || newImage.trim() // Set as main image if none selected
      }))
      setNewImage("")
    }
  }

  const removeImage = (image: string) => {
    const updatedImages = formData.images.filter(img => img !== image)
    setFormData(prev => ({
      ...prev,
      images: updatedImages,
      mainImage: prev.mainImage === image ? (updatedImages[0] || "") : prev.mainImage
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validateForm()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Basic Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="make" className="text-sm font-medium">Make *</Label>
              <Input
                id="make"
                value={formData.make}
                onChange={(e) => handleInputChange("make", e.target.value)}
                required
                className={errors.make ? "border-red-500" : ""}
                placeholder="e.g., Toyota"
              />
              {errors.make && <p className="text-red-500 text-xs">{errors.make}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="model" className="text-sm font-medium">Model *</Label>
              <Input
                id="model"
                value={formData.model}
                onChange={(e) => handleInputChange("model", e.target.value)}
                required
                className={errors.model ? "border-red-500" : ""}
                placeholder="e.g., Camry"
              />
              {errors.model && <p className="text-red-500 text-xs">{errors.model}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="year" className="text-sm font-medium">Year *</Label>
              <Input
                id="year"
                type="number"
                value={formData.year}
                onChange={(e) => handleInputChange("year", parseInt(e.target.value))}
                required
                className={errors.year ? "border-red-500" : ""}
                min="1900"
                max={new Date().getFullYear() + 1}
              />
              {errors.year && <p className="text-red-500 text-xs">{errors.year}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-sm font-medium">Price (£) *</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => handleInputChange("price", parseFloat(e.target.value))}
                required
                className={errors.price ? "border-red-500" : ""}
                min="0"
              />
              {errors.price && <p className="text-red-500 text-xs">{errors.price}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="mileage" className="text-sm font-medium">Mileage *</Label>
              <Input
                id="mileage"
                type="number"
                value={formData.mileage}
                onChange={(e) => handleInputChange("mileage", parseInt(e.target.value))}
                required
                className={errors.mileage ? "border-red-500" : ""}
                min="0"
              />
              {errors.mileage && <p className="text-red-500 text-xs">{errors.mileage}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fuelType" className="text-sm font-medium">Fuel Type *</Label>
              <Select value={formData.fuelType} onValueChange={(value) => handleInputChange("fuelType", value)}>
                <SelectTrigger className={errors.fuelType ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select fuel type" />
                </SelectTrigger>
                <SelectContent>
                  {fuelTypes.map(type => (
                    <SelectItem key={type} value={type}>
                      {type.replace(/_/g, " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="transmission" className="text-sm font-medium">Transmission *</Label>
              <Select value={formData.transmission} onValueChange={(value) => handleInputChange("transmission", value)}>
                <SelectTrigger className={errors.transmission ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select transmission" />
                </SelectTrigger>
                <SelectContent>
                  {transmissions.map(type => (
                    <SelectItem key={type} value={type}>
                      {type.replace(/_/g, " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bodyStyle" className="text-sm font-medium">Body Style *</Label>
              <Select value={formData.bodyStyle} onValueChange={(value) => handleInputChange("bodyStyle", value)}>
                <SelectTrigger className={errors.bodyStyle ? "border-red-500" : ""}>
                  <SelectValue placeholder="Select body style" />
                </SelectTrigger>
                <SelectContent>
                  {bodyStyles.map(style => (
                    <SelectItem key={style} value={style}>
                      {style.replace(/_/g, " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="color" className="text-sm font-medium">Color *</Label>
              <Input
                id="color"
                value={formData.color}
                onChange={(e) => handleInputChange("color", e.target.value)}
                required
                className={errors.color ? "border-red-500" : ""}
                placeholder="e.g., Red"
              />
              {errors.color && <p className="text-red-500 text-xs">{errors.color}</p>}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Technical Specifications */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Technical Specifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="doors" className="text-sm font-medium">Doors *</Label>
              <Input
                id="doors"
                type="number"
                value={formData.doors}
                onChange={(e) => handleInputChange("doors", parseInt(e.target.value))}
                required
                className={errors.doors ? "border-red-500" : ""}
                min="1"
                max="10"
              />
              {errors.doors && <p className="text-red-500 text-xs">{errors.doors}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="seats" className="text-sm font-medium">Seats *</Label>
              <Input
                id="seats"
                type="number"
                value={formData.seats}
                onChange={(e) => handleInputChange("seats", parseInt(e.target.value))}
                required
                className={errors.seats ? "border-red-500" : ""}
                min="1"
                max="20"
              />
              {errors.seats && <p className="text-red-500 text-xs">{errors.seats}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="engineSize" className="text-sm font-medium">Engine Size (L)</Label>
              <Input
                id="engineSize"
                type="number"
                step="0.1"
                value={formData.engineSize}
                onChange={(e) => handleInputChange("engineSize", parseFloat(e.target.value))}
                min="0"
                max="10"
                placeholder="e.g., 2.0"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="power" className="text-sm font-medium">Power (HP)</Label>
              <Input
                id="power"
                type="number"
                value={formData.power}
                onChange={(e) => handleInputChange("power", parseInt(e.target.value))}
                min="0"
                placeholder="e.g., 150"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium">Description *</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              rows={4}
              required
              className={errors.description ? "border-red-500" : ""}
              placeholder="Describe the vehicle's features, condition, and any notable details..."
            />
            {errors.description && <p className="text-red-500 text-xs">{errors.description}</p>}
          </div>
        </CardContent>
      </Card>

      {/* Features */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2">
            <Input
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              placeholder="Add a feature (e.g., Bluetooth, Sunroof)..."
              onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
              className="flex-1"
            />
            <Button type="button" onClick={addFeature} className="sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add
            </Button>
          </div>
          {formData.features.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {formData.features.map((feature, index) => (
                <Badge key={index} variant="secondary" className="flex items-center gap-1 px-3 py-1">
                  {feature}
                  <X
                    className="h-3 w-3 cursor-pointer hover:text-destructive"
                    onClick={() => removeFeature(feature)}
                  />
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Images */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold">Vehicle Images *</CardTitle>
        </CardHeader>
        <CardContent className="pt-0">
          <ImageUpload
            images={formData.images}
            onImagesChange={(newImages) => handleInputChange("images", newImages)}
            mainImage={formData.mainImage}
            onMainImageChange={(image) => handleInputChange("mainImage", image)}
            maxImages={10}
          />
          {errors.images && (
            <p className="text-red-500 text-xs mt-2">{errors.images}</p>
          )}
          {errors.mainImage && (
            <p className="text-red-500 text-xs mt-2">{errors.mainImage}</p>
          )}
        </CardContent>
      </Card>

      {/* Additional Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Additional Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="vin" className="text-sm font-medium">VIN</Label>
              <Input
                id="vin"
                value={formData.vin}
                onChange={(e) => handleInputChange("vin", e.target.value)}
                placeholder="Vehicle Identification Number"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="registrationNumber" className="text-sm font-medium">Registration Number</Label>
              <Input
                id="registrationNumber"
                value={formData.registrationNumber}
                onChange={(e) => handleInputChange("registrationNumber", e.target.value)}
                placeholder="License plate number"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="previousOwners" className="text-sm font-medium">Previous Owners</Label>
              <Input
                id="previousOwners"
                type="number"
                value={formData.previousOwners}
                onChange={(e) => handleInputChange("previousOwners", parseInt(e.target.value))}
                min="0"
                max="20"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="motExpiry" className="text-sm font-medium">MOT Expiry</Label>
              <Input
                id="motExpiry"
                type="date"
                value={formData.motExpiry}
                onChange={(e) => handleInputChange("motExpiry", e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="warrantyMonths" className="text-sm font-medium">Warranty (Months)</Label>
              <Input
                id="warrantyMonths"
                type="number"
                value={formData.warrantyMonths}
                onChange={(e) => handleInputChange("warrantyMonths", parseInt(e.target.value))}
                min="0"
                max="120"
              />
            </div>

            <div className="flex items-center space-x-2 pt-6">
              <Checkbox
                id="hpiChecked"
                checked={formData.hpiChecked}
                onCheckedChange={(checked) => handleInputChange("hpiChecked", checked)}
              />
              <Label htmlFor="hpiChecked" className="text-sm font-medium cursor-pointer">HPI Checked</Label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="condition" className="text-sm font-medium">Condition</Label>
              <Select value={formData.condition} onValueChange={(value) => handleInputChange("condition", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select condition" />
                </SelectTrigger>
                <SelectContent>
                  {conditions.map(condition => (
                    <SelectItem key={condition} value={condition}>
                      {condition.replace(/_/g, " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="status" className="text-sm font-medium">Status</Label>
              <Select value={formData.status} onValueChange={(value) => handleInputChange("status", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  {statuses.map(status => (
                    <SelectItem key={status} value={status}>
                      {status.replace(/_/g, " ")}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="featured"
              checked={formData.featured}
              onCheckedChange={(checked) => handleInputChange("featured", checked)}
            />
            <Label htmlFor="featured" className="text-sm font-medium cursor-pointer">Featured Vehicle</Label>
          </div>
        </CardContent>
      </Card>

      {/* Form Actions */}
      <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4 border-t">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
          className="sm:w-auto w-full"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          disabled={isLoading}
          className="sm:w-auto w-full"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
              Saving...
            </>
          ) : initialData ? "Update Vehicle" : "Create Vehicle"}
        </Button>
      </div>
    </form>
  )
}