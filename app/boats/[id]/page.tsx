import type React from "react"
import { notFound } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MOCK_BOATS } from "@/lib/boats-data"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Edit, Calendar, FileText, Wrench, Ruler, Ship, User, MapPin, Gauge } from "lucide-react"

interface BoatDetailsPageProps {
  params: Promise<{
    id: string
  }>
}

export default async function BoatDetailsPage({ params }: BoatDetailsPageProps) {
  const { id } = await params
  const boat = MOCK_BOATS.find((b) => b.id === id)

  if (!boat) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      {/* Navigation */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" className="pl-0 hover:pl-2 transition-all" asChild>
          <Link href="/boats">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Boats
          </Link>
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column - Image & Key Info */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="border-none shadow-soft overflow-hidden p-0">
            <div className="relative aspect-[4/3] w-full">
              <Image src={boat.image || "/placeholder.svg"} alt={boat.name} fill className="object-cover" />
              <div className="absolute top-4 right-4">
                <Badge
                  variant={
                    boat.status === "Active" ? "success" : boat.status === "Maintenance" ? "warning" : "secondary"
                  }
                  className="shadow-lg backdrop-blur-md bg-white/80"
                >
                  {boat.status}
                </Badge>
              </div>
            </div>
            <div className="p-6 bg-card">
              <h1 className="text-3xl font-bold tracking-tight mb-1 text-primary">{boat.name}</h1>
              <p className="text-muted-foreground font-mono text-sm mb-6">{boat.registrationNumber}</p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-secondary/30 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    <Ruler className="h-3 w-3" /> Length
                  </div>
                  <div className="font-bold text-lg">{boat.length}m</div>
                </div>
                <div className="bg-secondary/30 p-3 rounded-lg">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider mb-1">
                    <Ship className="h-3 w-3" /> Type
                  </div>
                  <div className="font-bold text-lg">{boat.type}</div>
                </div>
              </div>

              <Button className="w-full shadow-md shadow-primary/20">
                <Edit className="mr-2 h-4 w-4" />
                Edit Vessel
              </Button>
            </div>
          </Card>

          <Card className="border-none shadow-soft bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                Owner
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                  {boat.owner.charAt(0)}
                </div>
                <div>
                  <div className="font-bold text-lg">{boat.owner}</div>
                  <Link href="#" className="text-sm text-primary hover:underline">
                    View Profile
                  </Link>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-none shadow-soft">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                Location
              </CardTitle>
            </CardHeader>
            <CardContent>
              {boat.currentBerth ? (
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-3 bg-secondary/30 rounded-lg border border-border/50">
                    <span className="text-muted-foreground text-sm">Current Berth</span>
                    <span className="font-mono font-bold text-primary">{boat.currentBerth}</span>
                  </div>
                  <div className="aspect-video w-full bg-slate-100 rounded-lg relative overflow-hidden flex items-center justify-center text-muted-foreground text-sm">
                    <MapPin className="mr-2 h-4 w-4" /> Map Preview
                  </div>
                  <Button variant="outline" className="w-full bg-transparent">
                    Change Berth
                  </Button>
                </div>
              ) : (
                <div className="text-center py-4 space-y-3">
                  <p className="text-muted-foreground text-sm">Not currently assigned to a berth</p>
                  <Button variant="outline" className="w-full bg-transparent">
                    Assign Berth
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Detailed Content */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="details" className="w-full">
            <TabsList className="w-full justify-start bg-transparent border-b border-border/60 p-0 mb-8 h-auto rounded-none gap-6">
              <TabsTrigger
                value="details"
                className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
              >
                Details
              </TabsTrigger>
              <TabsTrigger
                value="maintenance"
                className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
              >
                Maintenance
              </TabsTrigger>
              <TabsTrigger
                value="documents"
                className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
              >
                Documents
              </TabsTrigger>
              <TabsTrigger
                value="history"
                className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
              >
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="details" className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Basic Specs */}
              <Card className="border-none shadow-soft">
                <CardHeader>
                  <CardTitle>Technical Specifications</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Make & Model</p>
                      <p className="font-medium text-lg">
                        {boat.make} {boat.model}
                      </p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Year</p>
                      <p className="font-medium text-lg">{boat.year}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Color</p>
                      <div className="flex items-center gap-2">
                        <div
                          className="h-4 w-4 rounded-full border shadow-sm"
                          style={{ backgroundColor: boat.color.toLowerCase() }}
                        />
                        <p className="font-medium text-lg capitalize">{boat.color}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Hull Type</p>
                      <p className="font-medium text-lg">{boat.hullType}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Engine</p>
                      <p className="font-medium text-lg">{boat.engineType}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">Max Speed</p>
                      <div className="flex items-center gap-2">
                        <Gauge className="h-4 w-4 text-muted-foreground" />
                        <p className="font-medium text-lg">{boat.maxSpeed} knots</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground font-medium">
                        Fuel Capacity
                      </p>
                      <p className="font-medium text-lg">{boat.fuelCapacity} L</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Insurance Information */}
              <Card className="border-none shadow-soft">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle>Insurance Coverage</CardTitle>
                  <Badge variant="success" className="px-3">
                    Active
                  </Badge>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 rounded-xl bg-secondary/30 border border-transparent hover:border-border transition-colors">
                      <p className="text-sm text-muted-foreground mb-1">Provider</p>
                      <p className="font-semibold text-lg">{boat.insurance.provider}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-secondary/30 border border-transparent hover:border-border transition-colors">
                      <p className="text-sm text-muted-foreground mb-1">Policy Number</p>
                      <p className="font-mono font-semibold text-lg">{boat.insurance.policyNumber}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-secondary/30 border border-transparent hover:border-border transition-colors md:col-span-2 flex justify-between items-center">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Expiration Date</p>
                        <p className="font-semibold text-lg">{boat.insurance.expiryDate}</p>
                      </div>
                      {new Date(boat.insurance.expiryDate) <
                        new Date(new Date().setMonth(new Date().getMonth() + 2)) && (
                        <Badge variant="warning">Renew Soon</Badge>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent
              value="maintenance"
              className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500"
            >
              <Card className="border-none shadow-soft">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div>
                    <CardTitle>Maintenance Log</CardTitle>
                    <CardDescription>Track and manage maintenance activities</CardDescription>
                  </div>
                  <Button variant="outline" size="sm">
                    <PlusIcon className="mr-2 h-4 w-4" /> Add Record
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col items-center justify-center py-12 text-muted-foreground border-2 border-dashed border-border rounded-xl bg-secondary/20">
                    <div className="h-16 w-16 rounded-full bg-background flex items-center justify-center mb-4 shadow-sm">
                      <Wrench className="h-8 w-8 text-muted-foreground/50" />
                    </div>
                    <h3 className="text-lg font-medium text-foreground mb-1">No maintenance records found</h3>
                    <p className="text-sm max-w-sm text-center mb-6">
                      Start tracking repairs, services, and routine checks for this vessel.
                    </p>
                    <Button>Create First Record</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="documents" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {["Registration", "Insurance Policy", "Owner Manual"].map((doc) => (
                  <Card
                    key={doc}
                    className="cursor-pointer group hover:shadow-lg transition-all duration-300 border-none shadow-soft"
                  >
                    <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                      <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                        <FileText className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-medium">{doc}</h3>
                        <p className="text-xs text-muted-foreground">PDF • Updated 2m ago</p>
                      </div>
                      <Button variant="ghost" size="sm" className="w-full mt-2">
                        Download
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                <Card className="cursor-pointer border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 transition-all shadow-none flex flex-col items-center justify-center p-6 gap-4">
                  <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center">
                    <PlusIcon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <span className="font-medium text-muted-foreground">Upload Document</span>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="history" className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card className="border-none shadow-soft">
                <CardHeader>
                  <CardTitle>Activity History</CardTitle>
                  <CardDescription>All activities related to this boat</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center py-12 text-muted-foreground">
                    <div className="text-center">
                      <Calendar className="mx-auto h-12 w-12 text-muted-foreground/50" />
                      <p className="mt-2">No activity history</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

function PlusIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </svg>
  )
}
