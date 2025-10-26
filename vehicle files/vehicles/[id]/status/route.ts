import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

// PATCH /api/vehicles/[id]/status - Update vehicle status
export async function PATCH(
    request: NextRequest,
    { params }: { params: { id: string } }
) {
    try {
        const body = await request.json()
        const { status } = body

        if (!status || !['AVAILABLE', 'RESERVED', 'SOLD'].includes(status)) {
            return NextResponse.json(
                { error: 'Valid status is required' },
                { status: 400 }
            )
        }

        const vehicle = await prisma.vehicle.findUnique({
            where: { id: params.id }
        })

        if (!vehicle) {
            return NextResponse.json(
                { error: 'Vehicle not found' },
                { status: 404 }
            )
        }

        const updatedVehicle = await prisma.vehicle.update({
            where: { id: params.id },
            data: { status }
        })

        return NextResponse.json(updatedVehicle)
    } catch (error) {
        console.error('Error updating vehicle status:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}