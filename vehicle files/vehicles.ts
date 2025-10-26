import { useToast } from "@/components/ui/use-toast"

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
    motExpiry: string | null
    hpiChecked: boolean
    warrantyMonths: number | null
    condition: string
    status: string
    featured: boolean
    views: number
    createdAt: string
    updatedAt: string
}

export interface CreateVehicleData {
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
    engineSize?: number
    power?: number
    description: string
    features: string[]
    images: string[]
    mainImage: string
    vin?: string
    registrationNumber?: string
    previousOwners?: number
    motExpiry?: string
    hpiChecked?: boolean
    warrantyMonths?: number
    condition?: string
    status?: string
    featured?: boolean
}

export interface UpdateVehicleData extends Partial<CreateVehicleData> { }

class VehicleService {
    private baseUrl = '/api/vehicles'

    async getAllVehicles(page: number = 1, limit: number = 10, filters?: { status?: string; featured?: boolean }) {
        const params = new URLSearchParams({
            page: page.toString(),
            limit: limit.toString(),
            ...(filters?.status && { status: filters.status }),
            ...(filters?.featured !== undefined && { featured: filters.featured.toString() })
        })

        const response = await fetch(`${this.baseUrl}?${params}`)

        if (!response.ok) {
            throw new Error('Failed to fetch vehicles')
        }

        return response.json()
    }

    async getVehicleById(id: string): Promise<Vehicle> {
        const response = await fetch(`${this.baseUrl}/${id}`)

        if (!response.ok) {
            throw new Error('Failed to fetch vehicle')
        }

        return response.json()
    }

    async createVehicle(vehicleData: CreateVehicleData): Promise<Vehicle> {
        const response = await fetch(this.baseUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(vehicleData),
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.error || 'Failed to create vehicle')
        }

        return response.json()
    }

    async updateVehicle(id: string, vehicleData: UpdateVehicleData): Promise<Vehicle> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(vehicleData),
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.error || 'Failed to update vehicle')
        }

        return response.json()
    }

    async deleteVehicle(id: string): Promise<void> {
        const response = await fetch(`${this.baseUrl}/${id}`, {
            method: 'DELETE',
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.error || 'Failed to delete vehicle')
        }
    }

    async updateVehicleStatus(id: string, status: string): Promise<Vehicle> {
        const response = await fetch(`${this.baseUrl}/${id}/status`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status }),
        })

        if (!response.ok) {
            const error = await response.json()
            throw new Error(error.error || 'Failed to update vehicle status')
        }

        return response.json()
    }
}

export const vehicleService = new VehicleService()