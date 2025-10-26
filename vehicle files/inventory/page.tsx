// app/inventory/page.tsx
import { Suspense } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { VehicleFilters } from "@/components/inventory/vehicle-filters"
import { VehicleCard } from "@/components/inventory/vehicle-card"
import { Skeleton } from "@/components/ui/skeleton"
import { prisma } from "@/lib/prisma"

type SearchParams = Promise<{
  make?: string
  model?: string
  minPrice?: string
  maxPrice?: string
  minYear?: string
  maxYear?: string
  fuelType?: string
  transmission?: string
  bodyStyle?: string
  maxMileage?: string
}>

async function getVehicles(searchParams: any) {
  try {
    const where: any = {
      status: 'AVAILABLE' // only show available vehicles
    }

    // Apply filters based on searchParams
    if (searchParams.make) {
      where.make = {
        contains: searchParams.make,
        mode: 'insensitive'
      }
    }
    if (searchParams.model) {
      where.model = {
        contains: searchParams.model,
        mode: 'insensitive'
      }
    }
    if (searchParams.minPrice || searchParams.maxPrice) {
      where.price = {}
      if (searchParams.minPrice) {
        where.price.gte = parseInt(searchParams.minPrice)
      }
      if (searchParams.maxPrice) {
        where.price.lte = parseInt(searchParams.maxPrice)
      }
    }
    if (searchParams.minYear || searchParams.maxYear) {
      where.year = {}
      if (searchParams.minYear) {
        where.year.gte = parseInt(searchParams.minYear)
      }
      if (searchParams.maxYear) {
        where.year.lte = parseInt(searchParams.maxYear)
      }
    }
    if (searchParams.fuelType) {
      where.fuelType = searchParams.fuelType
    }
    if (searchParams.transmission) {
      where.transmission = searchParams.transmission
    }
    if (searchParams.bodyStyle) {
      where.bodyStyle = searchParams.bodyStyle
    }
    if (searchParams.maxMileage) {
      where.mileage = {
        lte: parseInt(searchParams.maxMileage)
      }
    }

    const vehicles = await prisma.vehicle.findMany({
      where,
      orderBy: {
        createdAt: 'desc'
      }
    })

    return vehicles
  } catch (error) {
    console.error('Error fetching vehicles:', error)
    return []
  }
}

function VehicleGrid({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<VehicleGridSkeleton />}>
      <VehicleGridContent searchParams={searchParams} />
    </Suspense>
  )
}

async function VehicleGridContent({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams
  const vehicles = await getVehicles(params)

  return (
    <>
      <div className="mb-6">
        <p className="text-muted-foreground">
          Showing {vehicles.length} {vehicles.length === 1 ? "vehicle" : "vehicles"}
        </p>
      </div>
      {vehicles.length === 0 ? (
        <div className="col-span-full text-center py-12">
          <p className="text-lg text-muted-foreground">No vehicles found matching your criteria.</p>
          <p className="text-sm text-muted-foreground mt-2">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      )}
    </>
  )
}

function VehicleGridSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="space-y-4">
          <Skeleton className="h-64 w-full" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-8 w-1/2" />
          <Skeleton className="h-4 w-full" />
        </div>
      ))}
    </div>
  )
}

export default async function InventoryPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-muted/40 py-12">
          <div className="container">
            <h1 className="text-4xl font-bold mb-4">Our Inventory</h1>
            <p className="text-lg text-muted-foreground">Browse our selection of quality used vehicles</p>
          </div>
        </div>

        <div className="container py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <aside className="lg:col-span-1">
              <VehicleFilters />
            </aside>
            <div className="lg:col-span-3">
              <VehicleGrid searchParams={Promise.resolve(searchParams)} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}