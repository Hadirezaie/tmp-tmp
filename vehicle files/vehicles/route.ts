import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { VehicleStatus, VehicleCondition, FuelType, Transmission, BodyStyle } from '@prisma/client'

// POST /api/vehicles - Create a new vehicle
export async function POST(request: NextRequest) {
    try {
        console.log('API POST: Starting vehicle creation...')

        const body = await request.json()
        console.log('API POST: Received body:', body)

        // Validate required fields
        const requiredFields = [
            'make', 'model', 'year', 'price', 'mileage', 'fuelType',
            'transmission', 'bodyStyle', 'color', 'doors', 'seats',
            'description', 'engineSize', 'power'
        ]

        const missingFields = requiredFields.filter(field => {
            const value = body[field]
            return value === undefined || value === null || value === ''
        })

        if (missingFields.length > 0) {
            console.log('API POST: Missing required fields:', missingFields)
            return NextResponse.json(
                { error: `Missing required fields: ${missingFields.join(', ')}` },
                { status: 400 }
            )
        }

        // Validate enum values
        if (!Object.values(FuelType).includes(body.fuelType)) {
            console.log('API POST: Invalid fuel type:', body.fuelType)
            return NextResponse.json(
                { error: 'Invalid fuel type value' },
                { status: 400 }
            )
        }

        if (!Object.values(Transmission).includes(body.transmission)) {
            console.log('API POST: Invalid transmission:', body.transmission)
            return NextResponse.json(
                { error: 'Invalid transmission value' },
                { status: 400 }
            )
        }

        if (!Object.values(BodyStyle).includes(body.bodyStyle)) {
            console.log('API POST: Invalid body style:', body.bodyStyle)
            return NextResponse.json(
                { error: 'Invalid body style value' },
                { status: 400 }
            )
        }

        if (body.status && !Object.values(VehicleStatus).includes(body.status)) {
            console.log('API POST: Invalid status:', body.status)
            return NextResponse.json(
                { error: 'Invalid status value' },
                { status: 400 }
            )
        }

        if (body.condition && !Object.values(VehicleCondition).includes(body.condition)) {
            console.log('API POST: Invalid condition:', body.condition)
            return NextResponse.json(
                { error: 'Invalid condition value' },
                { status: 400 }
            )
        }

        // Check if VIN is unique if provided
        if (body.vin) {
            console.log('API POST: Checking VIN uniqueness:', body.vin)
            const existingVehicle = await prisma.vehicle.findUnique({
                where: { vin: body.vin }
            })
            if (existingVehicle) {
                console.log('API POST: VIN already exists')
                return NextResponse.json(
                    { error: 'Vehicle with this VIN already exists' },
                    { status: 400 }
                )
            }
        }

        // Prepare data for creation
        const vehicleData = {
            make: body.make,
            model: body.model,
            year: parseInt(body.year),
            price: parseFloat(body.price),
            mileage: parseInt(body.mileage),
            fuelType: body.fuelType,
            transmission: body.transmission,
            bodyStyle: body.bodyStyle,
            color: body.color,
            doors: parseInt(body.doors),
            seats: parseInt(body.seats),
            engineSize: parseFloat(body.engineSize),
            power: parseInt(body.power),
            description: body.description,
            features: body.features || [],
            images: body.images || [],
            mainImage: body.mainImage || (body.images?.[0]) || '',
            vin: body.vin || null,
            registrationNumber: body.registrationNumber || null,
            previousOwners: body.previousOwners ? parseInt(body.previousOwners) : null,
            motExpiry: body.motExpiry ? new Date(body.motExpiry) : null,
            hpiChecked: Boolean(body.hpiChecked) || false,
            warrantyMonths: body.warrantyMonths ? parseInt(body.warrantyMonths) : null,
            condition: (body.condition as VehicleCondition) || 'USED',
            status: (body.status as VehicleStatus) || 'AVAILABLE',
            featured: Boolean(body.featured) || false,
        }

        console.log('API POST: Creating vehicle with data:', vehicleData)

        const vehicle = await prisma.vehicle.create({
            data: vehicleData
        })

        console.log('API POST: Vehicle created successfully:', vehicle.id)

        return NextResponse.json(vehicle, { status: 201 })
    } catch (error: any) {
        console.error('API POST: Error creating vehicle:', error)
        console.error('API POST: Error details:', {
            name: error.name,
            message: error.message,
            code: error.code,
            stack: error.stack
        })

        // Handle specific Prisma errors
        if (error.code === 'P2002') {
            console.log('API POST: Prisma P2002 error - Unique constraint violation')
            return NextResponse.json(
                { error: 'A vehicle with this VIN or registration number already exists' },
                { status: 400 }
            )
        }

        if (error.code === 'P2025') {
            console.log('API POST: Prisma P2025 error - Record not found')
            return NextResponse.json(
                { error: 'Related record not found' },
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

// GET /api/vehicles - Get all vehicles
export async function GET(request: NextRequest) {
    try {
        console.log('API GET: Fetching vehicles...')

        const { searchParams } = new URL(request.url)
        const page = parseInt(searchParams.get('page') || '1')
        const limit = parseInt(searchParams.get('limit') || '100')
        const status = searchParams.get('status')
        const featured = searchParams.get('featured')

        console.log('API GET: Query params:', { page, limit, status, featured })

        const skip = (page - 1) * limit

        // Build where condition
        const where: any = {}

        if (status && Object.values(VehicleStatus).includes(status as VehicleStatus)) {
            where.status = status as VehicleStatus
        }

        if (featured !== null && featured !== undefined) {
            where.featured = featured === 'true'
        }

        console.log('API GET: Where condition:', where)

        // Get vehicles
        const vehicles = await prisma.vehicle.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: 'desc' }
        })

        // Get total count
        const total = await prisma.vehicle.count({ where })

        console.log(`API GET: Found ${vehicles.length} vehicles out of ${total} total`)

        return NextResponse.json({
            vehicles,
            pagination: {
                page,
                limit,
                total,
                pages: Math.ceil(total / limit)
            }
        })
    } catch (error: any) {
        console.error('API GET: Error fetching vehicles:', error)
        console.error('API GET: Error details:', {
            name: error.name,
            message: error.message,
            code: error.code
        })

        return NextResponse.json(
            {
                error: 'Failed to fetch vehicles',
                details: process.env.NODE_ENV === 'development' ? error.message : undefined
            },
            { status: 500 }
        )
    }
}