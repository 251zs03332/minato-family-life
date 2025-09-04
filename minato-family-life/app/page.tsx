import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  Search,
  GraduationCap,
  Heart,
  Hospital,
  TreePine,
  Palette,
  Lightbulb,
  ExternalLink,
  Globe,
  Menu,
} from "lucide-react"
import Image from "next/image"

export default function MinatoFamilyLife() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Heart className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h1 className="font-bold text-lg">Minato Family Life</h1>
                <p className="text-xs text-muted-foreground">Platinum Stay</p>
              </div>
            </div>

            <nav className="hidden md:flex items-center space-x-6">
              <a href="#" className="text-sm font-medium hover:text-primary transition-colors">
                Home
              </a>
              <a href="#properties" className="text-sm font-medium hover:text-primary transition-colors">
                Property Search
              </a>
              <a href="#education" className="text-sm font-medium hover:text-primary transition-colors">
                Education Hub
              </a>
              <a href="#family-life" className="text-sm font-medium hover:text-primary transition-colors">
                Family Life
              </a>
              <a href="#blog" className="text-sm font-medium hover:text-primary transition-colors">
                Blog
              </a>
              <a href="#contact" className="text-sm font-medium hover:text-primary transition-colors">
                Contact
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm">
                <Globe className="w-4 h-4" />
                <span className="font-medium">EN</span>
                <span className="text-muted-foreground">|</span>
                <span className="text-muted-foreground">JP</span>
              </div>
              <Button variant="ghost" size="sm" className="md:hidden">
                <Menu className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5" />
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl lg:text-6xl font-bold text-balance leading-tight">
                  Find Your Home & School in Tokyo
                </h1>
                <p className="text-lg lg:text-xl text-muted-foreground text-balance">東京で住まいと教育を、一緒に</p>
                <p className="text-lg text-muted-foreground">
                  Premium Housing × International Schools × Family Support
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="text-base">
                  <Search className="w-5 h-5 mr-2" />
                  Start Property Search
                </Button>
                <Button variant="outline" size="lg" className="text-base bg-transparent">
                  <GraduationCap className="w-5 h-5 mr-2" />
                  School Consultation
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
                <Image
                  src="/tokyo-minato-ward-skyline-with-modern-buildings-an.jpg"
                  alt="Tokyo Minato ward with expat families"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Property Search */}
      <section id="properties" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-center mb-8">Quick Property Search</h2>
            <Card className="p-6">
              <div className="grid md:grid-cols-4 gap-4">
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Area" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="hiroo">Hiroo</SelectItem>
                    <SelectItem value="azabu">Azabu</SelectItem>
                    <SelectItem value="roppongi">Roppongi</SelectItem>
                    <SelectItem value="shirokane">Shirokane</SelectItem>
                    <SelectItem value="akasaka">Akasaka</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Rent Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="200-400">¥200,000 - ¥400,000</SelectItem>
                    <SelectItem value="400-600">¥400,000 - ¥600,000</SelectItem>
                    <SelectItem value="600-800">¥600,000 - ¥800,000</SelectItem>
                    <SelectItem value="800-1000">¥800,000 - ¥1,000,000</SelectItem>
                    <SelectItem value="1000+">¥1,000,000+</SelectItem>
                  </SelectContent>
                </Select>

                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Layout" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2ldk">2LDK</SelectItem>
                    <SelectItem value="3ldk">3LDK</SelectItem>
                    <SelectItem value="4ldk+">4LDK+</SelectItem>
                  </SelectContent>
                </Select>

                <Button className="w-full">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Properties</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                image: "Modern apartment in Hiroo with family-friendly amenities",
                price: "¥450,000",
                layout: "3LDK",
                area: "Hiroo",
                station: "Hiroo Station 5min",
              },
              {
                image: "Luxury family residence in Azabu with international school nearby",
                price: "¥680,000",
                layout: "4LDK",
                area: "Azabu",
                station: "Azabu-Juban 3min",
              },
              {
                image: "Contemporary family home in Roppongi with garden",
                price: "¥520,000",
                layout: "3LDK",
                area: "Roppongi",
                station: "Roppongi 7min",
              },
            ].map((property, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] bg-muted">
                  <Image
                    src={`/abstract-geometric-shapes.png?height=300&width=400&query=${property.image}`}
                    alt={`Property in ${property.area}`}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl">{property.price}</h3>
                    <Badge variant="secondary">{property.layout}</Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-1" />
                      {property.area} • {property.station}
                    </div>
                  </div>
                  <Button className="w-full mt-4 bg-transparent" variant="outline">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Education Hub */}
      <section id="education" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">International Schools in Minato</h2>
            <p className="text-lg text-muted-foreground">World-class education for your children</p>
          </div>

          <div className="grid md:grid-cols-5 gap-6 mb-8">
            {["British School", "Nishimachi", "ASIJ", "German School", "Lycée Français"].map((school, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-md transition-shadow cursor-pointer">
                <GraduationCap className="w-8 h-8 mx-auto mb-3 text-primary" />
                <h3 className="font-medium text-sm">{school}</h3>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg">
              <ExternalLink className="w-4 h-4 mr-2" />
              View All Schools
            </Button>
          </div>
        </div>
      </section>

      {/* Family Life in Minato */}
      <section id="family-life" className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Living with Kids in Tokyo</h2>
            <p className="text-lg text-muted-foreground">Everything you need for family life in Minato</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Hospital,
                title: "外国語対応の病院",
                description: "International hospitals and clinics",
              },
              {
                icon: TreePine,
                title: "公園・遊び場ガイド",
                description: "Parks and playgrounds guide",
              },
              {
                icon: Palette,
                title: "習い事 & アクティビティ",
                description: "Classes and activities for kids",
              },
              {
                icon: Lightbulb,
                title: "港区の子育て支援制度",
                description: "Minato ward family support",
              },
            ].map((item, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-md transition-shadow">
                <item.icon className="w-12 h-12 mx-auto mb-4 text-accent" />
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Insights for Expat Families</h2>
            <p className="text-lg text-muted-foreground">Latest guides and market insights</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "How to Choose a School in Tokyo",
                image: "Guide to choosing international schools in Tokyo",
                excerpt: "Complete guide to selecting the right international school for your child in Tokyo.",
              },
              {
                title: "Relocation Checklist for Families",
                image: "Family moving checklist for Tokyo relocation",
                excerpt: "Essential steps and timeline for relocating your family to Tokyo smoothly.",
              },
              {
                title: "Tokyo Housing Market Trends 2025",
                image: "Tokyo real estate market analysis and trends",
                excerpt: "Latest insights into Tokyo's premium housing market and what to expect.",
              },
            ].map((article, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[16/9] bg-muted">
                  <Image
                    src={`/abstract-geometric-shapes.png?height=200&width=350&query=${article.image}`}
                    alt={article.title}
                    width={350}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-2">{article.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{article.excerpt}</p>
                  <Button variant="ghost" size="sm" className="p-0 h-auto">
                    Read More →
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Us */}
      <section id="contact" className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Supporting global families in Tokyo with premium housing solutions and comprehensive education guidance.
                We understand the unique challenges of international relocation and provide personalized support every
                step of the way.
              </p>
              <Button size="lg">Contact Us</Button>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted">
              <Image
                src="/professional-team-helping-international-families-i.jpg"
                alt="Our team helping families"
                width={600}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-bold">Minato Family Life</h3>
                  <p className="text-xs text-muted-foreground">Platinum Stay</p>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Premium housing and education solutions for international families in Tokyo.
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Property Search
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    School Consultation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Relocation Support
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Family Services
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Areas</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Hiroo
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Azabu
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Roppongi
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Shirokane
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Contact Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-foreground transition-colors">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>© 2025 Minato Family Life. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
