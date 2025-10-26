import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { VehicleStatus, VehicleCondition } from '@prisma/client'

// GET /api/vehicles/[id] - Get a specific vehicle
export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        console.log('API GET [id]: Fetching vehicle:', id)

        const vehicle = await prisma.vehicle.findUnique({
            where: { id }
        })

        if (!vehicle) {
            console.log('API GET [id]: Vehicle not found:', id)
            return NextResponse.json(
                { error: 'Vehicle not found' },
                { status: 404 }
            )
        }

        console.log('API GET [id]: Vehicle found:', vehicle.id)

        // Increment views
        await prisma.vehicle.update({
            where: { id },
            data: { views: { increment: 1 } }
        })

        return NextResponse.json(vehicle)
    } catch (error: any) {
        console.error('API GET [id]: Error fetching vehicle:', error)

        return NextResponse.json(
            {
                error: 'Internal server error',
                details: process.env.NODE_ENV === 'development' ? error.message : undefined
            },
            { status: 500 }
        )
    }
}

// PUT /api/vehicles/[id] - Update a vehicle
export async function PUT(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        console.log('API PUT: Updating vehicle:', id)

        const body = await request.json()
        console.log('API PUT: Update data:', body)

        // Check if vehicle exists
        const existingVehicle = await prisma.vehicle.findUnique({
            where: { id }
        })

        if (!existingVehicle) {
            console.log('API PUT: Vehicle not found:', id)
            return NextResponse.json(
                { error: 'Vehicle not found' },
                { status: 404 }
            )
        }

        // Validate enum values if provided
        if (body.status && !Object.values(VehicleStatus).includes(body.status)) {
            console.log('API PUT: Invalid status:', body.status)
            return NextResponse.json(
                { error: 'Invalid status value' },
                { status: 400 }
            )
        }

        if (body.condition && !Object.values(VehicleCondition).includes(body.condition)) {
            console.log('API PUT: Invalid condition:', body.condition)
            return NextResponse.json(
                { error: 'Invalid condition value' },
                { status: 400 }
            )
        }

        // Check if VIN is unique if provided and changed
        if (body.vin && body.vin !== existingVehicle.vin) {
            console.log('API PUT: Checking VIN uniqueness:', body.vin)
            const vehicleWithVIN = await prisma.vehicle.findUnique({
                where: { vin: body.vin }
            })
            if (vehicleWithVIN && vehicleWithVIN.id !== id) {
                console.log('API PUT: VIN already exists')
                return NextResponse.json(
                    { error: 'Vehicle with this VIN already exists' },
                    { status: 400 }
                )
            }
        }

        // Prepare update data
        const updateData: any = {}

        // Helper function to safely add fields
        const addField = (field: string, value: any, transform?: (val: any) => any) => {
            if (value !== undefined && value !== null && value !== '') {
                updateData[field] = transform ? transform(value) : value
            }
        }

        // Add fields conditionally
        addField('make', body.make)
        addField('model', body.model)
        addField('year', body.year, (val) => parseInt(val))
        addField('price', body.price, (val) => parseFloat(val))
        addField('mileage', body.mileage, (val) => parseInt(val))
        addField('fuelType', body.fuelType)
        addField('transmission', body.transmission)
        addField('bodyStyle', body.bodyStyle)
        addField('color', body.color)
        addField('doors', body.doors, (val) => parseInt(val))
        addField('seats', body.seats, (val) => parseInt(val))
        addField('engineSize', body.engineSize, (val) => parseFloat(val))
        addField('power', body.power, (val) => parseInt(val))
        addField('description', body.description)
        addField('features', body.features)
        addField('images', body.images)
        addField('mainImage', body.mainImage)
        addField('vin', body.vin)
        addField('registrationNumber', body.registrationNumber)
        addField('previousOwners', body.previousOwners, (val) => parseInt(val))
        addField('motExpiry', body.motExpiry, (val) => new Date(val))
        addField('hpiChecked', body.hpiChecked)
        addField('warrantyMonths', body.warrantyMonths, (val) => parseInt(val))
        addField('condition', body.condition)
        addField('status', body.status)
        addField('featured', body.featured)

        console.log('API PUT: Final update data:', updateData)

        const vehicle = await prisma.vehicle.update({
            where: { id },
            data: updateData
        })

        console.log('API PUT: Vehicle updated successfully:', vehicle.id)

        return NextResponse.json(vehicle)
    } catch (error: any) {
        console.error('API PUT: Error updating vehicle:', error)

        if (error.code === 'P2002') {
            return NextResponse.json(
                { error: 'A vehicle with this VIN or registration number already exists' },
                { status: 400 }
            )
        }

        return NextResponse.json(
            {
                error: 'Internal server error',
                details: process.env.NODE_ENV === 'development' ? error.message : undefined
            },
            { status: 500 }
        )
    }
}

// DELETE /api/vehicles/[id] - Delete a vehicle
export async function DELETE(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params
        console.log('API DELETE: Deleting vehicle:', id)

        // Check if vehicle exists
        const existingVehicle = await prisma.vehicle.findUnique({
            where: { id }
        })

        if (!existingVehicle) {
            console.log('API DELETE: Vehicle not found:', id)
            return NextResponse.json(
                { error: 'Vehicle not found' },
                { status: 404 }
            )
        }

        await prisma.vehicle.delete({
            where: { id }
        })

        console.log('API DELETE: Vehicle deleted successfully:', id)

        return NextResponse.json({ message: 'Vehicle deleted successfully' })
    } catch (error: any) {
        console.error('API DELETE: Error deleting vehicle:', error)

        return NextResponse.json(
            {
                error: 'Internal server error',
                details: process.env.NODE_ENV === 'development' ? error.message : undefined
            },
            { status: 500 }
        )
    }
}