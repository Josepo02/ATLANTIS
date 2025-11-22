import { notFound } from "next/navigation"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Mail,
  Phone,
  MapPin,
  Calendar,
  CreditCard,
  FileText,
  Plus,
  Shield,
  Anchor,
  History,
  MessageSquare,
  ChevronLeft,
} from "lucide-react"
import { MOCK_MEMBERS } from "@/lib/members-data"
import Link from "next/link"

interface MemberPageProps {
  params: Promise<{ id: string }>
}

export default async function MemberPage({ params }: MemberPageProps) {
  const { id } = await params
  const member = MOCK_MEMBERS.find((m) => m.id === id)

  if (!member) {
    notFound()
  }

  return (
    <div className="flex flex-col gap-8 animate-in fade-in duration-500">
      {/* Back Button */}
      <div>
        <Button variant="ghost" className="pl-0 hover:pl-2 transition-all" asChild>
          <Link href="/members">
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back to Members
          </Link>
        </Button>
      </div>

      {/* Header Profile Card */}
      <div className="relative overflow-hidden rounded-3xl bg-white shadow-soft border border-white/20 p-8">
        <div className="absolute top-0 right-0 -mt-16 -mr-16 h-64 w-64 rounded-full bg-gradient-to-br from-primary/5 to-blue-500/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 -mb-16 -ml-16 h-64 w-64 rounded-full bg-gradient-to-tr from-secondary/50 to-blue-500/10 blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-8">
          <div className="relative">
            <Avatar className="h-32 w-32 border-4 border-white shadow-lg">
              <AvatarImage src={member.avatar || "/placeholder.svg"} className="object-cover" />
              <AvatarFallback className="text-4xl bg-primary/5 text-primary font-light">
                {member.firstName[0]}
                {member.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="absolute bottom-2 right-2 h-5 w-5 rounded-full border-[3px] border-white bg-emerald-500 shadow-sm" />
          </div>

          <div className="flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-4xl font-bold tracking-tight text-primary">
                {member.firstName} {member.lastName}
              </h1>
              <Badge variant={member.status === "Active" ? "success" : "secondary"} className="text-sm px-3 py-1">
                {member.status}
              </Badge>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
              <div className="flex items-center gap-1.5 text-sm">
                <Shield className="h-4 w-4 text-primary/60" />
                <span className="font-medium">{member.type} Member</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-border" />
              <div className="flex items-center gap-1.5 text-sm font-mono bg-secondary/50 px-2 py-0.5 rounded-md">
                <span className="text-xs uppercase text-muted-foreground/70">ID</span>
                <span>{member.id}</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-border" />
              <div className="flex items-center gap-1.5 text-sm">
                <Calendar className="h-4 w-4 text-primary/60" />
                <span>Joined {member.joinDate}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-2">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4 text-accent" />
                <span className="hover:text-accent cursor-pointer transition-colors">{member.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-accent" />
                <span>{member.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="h-4 w-4 text-accent" />
                <span>123 Marina Bay Blvd, Miami, FL</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-4 md:mt-0 w-full md:w-auto">
            <Button className="shadow-lg shadow-primary/20 w-full sm:w-auto">
              <MessageSquare className="mr-2 h-4 w-4" />
              Send Message
            </Button>
            <Button variant="outline" className="bg-white/50 w-full sm:w-auto">
              Edit Profile
            </Button>
          </div>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="w-full justify-start bg-transparent border-b border-border/60 p-0 mb-8 h-auto rounded-none gap-6">
          <TabsTrigger
            value="overview"
            className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
          >
            Overview
          </TabsTrigger>
          <TabsTrigger
            value="boats"
            className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
          >
            Vessels{" "}
            <span className="ml-2 rounded-full bg-secondary px-2 py-0.5 text-xs font-medium text-foreground">
              {member.boats}
            </span>
          </TabsTrigger>
          <TabsTrigger
            value="financial"
            className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
          >
            Financial
          </TabsTrigger>
          <TabsTrigger
            value="documents"
            className="rounded-none border-b-2 border-transparent px-0 py-3 data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none text-muted-foreground data-[state=active]:text-primary text-base transition-all hover:text-primary/80"
          >
            Documents
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="md:col-span-2 space-y-6">
              <Card className="border-none shadow-soft">
                <CardHeader>
                  <CardTitle>Member Activity</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-center h-[200px] rounded-xl bg-secondary/30 border border-dashed border-border">
                    <div className="text-center space-y-2">
                      <History className="h-8 w-8 mx-auto text-muted-foreground/50" />
                      <p className="text-sm text-muted-foreground">Activity chart visualization would go here</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid gap-6 md:grid-cols-2">
                <Card className="border-none shadow-soft">
                  <CardHeader>
                    <CardTitle>Emergency Contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Name</p>
                      <p className="font-medium">Jane Doe</p>
                      <Badge variant="secondary" className="mt-1">
                        Spouse
                      </Badge>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Contact</p>
                      <div className="flex items-center gap-2 mt-1">
                        <Phone className="h-3.5 w-3.5 text-primary" />
                        <span>+1 234 567 899</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-soft bg-gradient-to-br from-primary/5 to-transparent">
                  <CardHeader>
                    <CardTitle>Club Status</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Access Level</span>
                      <Badge>Full Access</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Loyalty Tier</span>
                      <span className="text-amber-600 font-bold flex items-center gap-1">
                        Gold <span className="text-xs text-muted-foreground font-normal">(5+ years)</span>
                      </span>
                    </div>
                    <div className="pt-4 border-t border-primary/10">
                      <p className="text-xs text-muted-foreground">Next renewal: Dec 31, 2025</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="space-y-6">
              <Card className="border-none shadow-soft overflow-hidden">
                <div className="bg-primary h-2 w-full" />
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-3">
                  <Button
                    variant="outline"
                    className="justify-start h-12 hover:bg-secondary/50 hover:border-primary/30 group bg-transparent"
                  >
                    <div className="h-8 w-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                      <FileText className="h-4 w-4" />
                    </div>
                    Generate Invoice
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start h-12 hover:bg-secondary/50 hover:border-primary/30 group bg-transparent"
                  >
                    <div className="h-8 w-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                      <CreditCard className="h-4 w-4" />
                    </div>
                    Record Payment
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start h-12 hover:bg-secondary/50 hover:border-primary/30 group bg-transparent"
                  >
                    <div className="h-8 w-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                      <Anchor className="h-4 w-4" />
                    </div>
                    Assign New Berth
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-soft">
                <CardHeader>
                  <CardTitle>Notes</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground italic">
                    "Prefer communication via email. Usually visits on weekends with family."
                  </p>
                  <Button variant="link" className="px-0 mt-2 h-auto text-xs">
                    Add Note
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="boats" className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex justify-between mb-6 items-center">
            <div>
              <h3 className="text-xl font-bold text-primary">Registered Vessels</h3>
              <p className="text-muted-foreground text-sm">Manage boats owned by this member</p>
            </div>
            <Button className="shadow-md shadow-primary/20">
              <Plus className="mr-2 h-4 w-4" /> Add Boat
            </Button>
          </div>

          {member.boats > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="overflow-hidden border-none shadow-soft group hover:shadow-lg transition-all duration-300">
                <div className="flex flex-col sm:flex-row h-full">
                  <div className="w-full sm:w-48 bg-secondary/50 flex items-center justify-center min-h-[160px] sm:min-h-full group-hover:bg-secondary/80 transition-colors">
                    <Anchor className="h-12 w-12 text-primary/20" />
                  </div>
                  <div className="flex-1 p-6 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="text-xl font-bold text-primary">Sea Spirit</h4>
                        <Badge variant="success">Active</Badge>
                      </div>
                      <p className="text-sm font-medium text-muted-foreground mb-4">Reg: US-123456</p>

                      <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm mb-4">
                        <div>
                          <span className="text-muted-foreground text-xs uppercase block">Type</span>
                          <span className="font-medium">Sailing Yacht</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground text-xs uppercase block">Length</span>
                          <span className="font-medium">12m</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <Badge variant="outline" className="font-mono text-xs bg-secondary/50 border-none">
                        Berth A-12
                      </Badge>
                      <Button variant="ghost" size="sm" className="h-8 hover:text-primary">
                        Details &rarr;
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          ) : (
            <div className="text-center py-16 rounded-3xl border-2 border-dashed border-border bg-secondary/20">
              <Anchor className="h-12 w-12 mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="text-lg font-medium text-foreground">No boats registered</h3>
              <p className="text-muted-foreground text-sm mb-6">Add a vessel to this member's profile</p>
              <Button variant="outline">Register Boat</Button>
            </div>
          )}
        </TabsContent>

        <TabsContent value="financial" className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid gap-6 md:grid-cols-3 mb-8">
            <Card className="border-none shadow-soft bg-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Outstanding Balance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className={`text-3xl font-bold ${member.balance < 0 ? "text-rose-600" : "text-emerald-600"}`}>
                    ${Math.abs(member.balance).toFixed(2)}
                  </span>
                  {member.balance < 0 && (
                    <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">DUE</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-2">Last updated today</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft bg-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  YTD Spending
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-primary">$4,250.00</div>
                <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                  <span className="bg-emerald-100 rounded-full p-0.5 px-1.5">+12%</span> vs last year
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-soft bg-white">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-14 bg-slate-800 rounded-md text-white flex items-center justify-center text-[8px] font-bold tracking-widest shadow-sm">
                    VISA
                  </div>
                  <div>
                    <div className="font-bold text-sm">•••• 4242</div>
                    <div className="text-xs text-muted-foreground">Expires 12/25</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-none shadow-soft">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Transaction History</CardTitle>
              <Button variant="outline" size="sm">
                Download Statement
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-4 hover:bg-secondary/40 rounded-xl transition-colors group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center group-hover:bg-white group-hover:shadow-sm transition-all">
                        <CreditCard className="h-5 w-5 text-primary/60" />
                      </div>
                      <div>
                        <div className="font-semibold text-sm">Monthly Berth Fee</div>
                        <div className="text-xs text-muted-foreground">
                          Nov {i}, 2024 • INV-2024-{100 + i}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold text-sm">-$450.00</div>
                      <Badge variant="success" className="text-[10px] h-5 px-1.5">
                        Paid
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="documents" className="mt-0 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {["ID Card", "Insurance Policy", "Berth Contract", "Safety Certificate"].map((doc) => (
              <Card
                key={doc}
                className="cursor-pointer hover:-translate-y-1 transition-all duration-300 border-none shadow-soft hover:shadow-lg group"
              >
                <CardContent className="flex flex-col items-center justify-center p-8 gap-4">
                  <div className="h-16 w-16 rounded-2xl bg-blue-50 text-blue-500 flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                    <FileText className="h-8 w-8" />
                  </div>
                  <div className="text-center space-y-1">
                    <span className="font-semibold block">{doc}</span>
                    <Badge variant="secondary" className="text-[10px] uppercase">
                      PDF • 2.4 MB
                    </Badge>
                  </div>
                </CardContent>
                <div className="h-1 w-full bg-secondary group-hover:bg-blue-500 transition-colors duration-300" />
              </Card>
            ))}
            <Card className="cursor-pointer border-2 border-dashed border-border hover:border-primary hover:bg-primary/5 transition-all duration-300 shadow-none flex flex-col items-center justify-center p-8 gap-4 text-muted-foreground hover:text-primary">
              <div className="h-16 w-16 rounded-full border-2 border-current flex items-center justify-center">
                <Plus className="h-8 w-8" />
              </div>
              <span className="font-medium">Upload Document</span>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
