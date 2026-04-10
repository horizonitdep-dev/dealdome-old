import type React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  Target,
  Heart,
  Shield,
  Zap,
  Calendar,
  Award,
  Car,
  Home,
  Smartphone,
  Sofa,
  Briefcase,
  Search,
  HandHeart,
  Eye,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-40 to-primary-30 py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <Badge variant="secondary" className="mb-4 bg-gray-100">
            About DealDome
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Your Trusted Local <br />
            <span className="text-primary">Marketplace</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            DealDome is where buying and selling becomes simple, safe, and
            rewarding. From cars to real estate, electronics to furniture, and
            everything in between – discover endless opportunities in your local
            community.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="min-w-[160px] bg-primary-60 hover:bg-primary-80"
            >
              <Search className="mr-2 h-4 w-4" />
              Start Exploring
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="min-w-[160px] bg-white/80"
            >
              <Users className="mr-2 h-4 w-4" />
              Join Our Community
            </Button>
          </div>
        </div>
      </section>

      {/* Platform Categories */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              What You Can Find on DealDome
            </h2>
            <p className="text-lg text-gray-600">
              Everything you need, all in one place
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                <Car className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Vehicles</h3>
              <p className="text-sm text-gray-600">Cars, Bikes & More</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3">
                <Home className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Real Estate</h3>
              <p className="text-sm text-gray-600">Buy, Rent & Sell</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                <Smartphone className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Electronics</h3>
              <p className="text-sm text-gray-600">Phones, Laptops & Tech</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-3">
                <Sofa className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Furniture</h3>
              <p className="text-sm text-gray-600">Home & Office</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mb-3">
                <Briefcase className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Services</h3>
              <p className="text-sm text-gray-600">Professional Services</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Mission & Vision
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Building bridges between buyers and sellers in every community
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                  <Target className="h-8 w-8 text-emerald-600" />
                </div>
                <CardTitle className="text-2xl text-gray-900">
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center leading-relaxed">
                  To empower individuals and small businesses to grow,
                  declutter, and find great deals by providing a simple, safe,
                  and trusted platform that connects local buyers and sellers
                  across all categories.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Eye className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-gray-900">
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center leading-relaxed">
                  To create the most trusted, user-friendly, and safe
                  marketplace that connects buyers and sellers locally, making
                  it easy for everyone to find exactly what they&apos;re looking
                  for.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that make DealDome a trusted marketplace
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                <Eye className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Transparency
              </h3>
              <p className="text-gray-600">
                We believe in clear, honest communication and transparent
                processes that build trust between all users.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <HandHeart className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Community Trust
              </h3>
              <p className="text-gray-600">
                Building a safe environment where community members can trade
                with confidence and peace of mind.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <Zap className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Simplicity
              </h3>
              <p className="text-gray-600">
                Making buying and selling effortless with intuitive design and
                straightforward processes for everyone.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <Heart className="h-8 w-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Customer Support
              </h3>
              <p className="text-gray-600">
                Providing exceptional support to ensure every user has a
                positive experience on our platform.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              DealDome by the Numbers
            </h2>
            <p className="text-lg text-gray-600">Growing stronger every day</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-60 mb-2">
                50K+
              </div>
              <div className="text-gray-600">Active Users</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-60 mb-2">
                100K+
              </div>
              <div className="text-gray-600">Items Listed</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-60 mb-2">
                25K+
              </div>
              <div className="text-gray-600">Successful Deals</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-primary-60 mb-2">
                15+
              </div>
              <div className="text-gray-600">Cities Covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose DealDome */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose DealDome?
            </h2>
            <p className="text-xl text-gray-600">What makes us different</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <Shield className="h-8 w-8 text-green-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Safe & Secure
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Advanced security measures and verification processes ensure
                  safe transactions for all users.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="h-8 w-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Local Community
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Connect with buyers and sellers in your local area for
                  convenient and personal transactions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="text-center pb-4">
                <div className="mx-auto w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Zap className="h-8 w-8 text-purple-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">
                  Easy to Use
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-center">
                  Intuitive interface makes listing items and finding deals
                  quick and effortless for everyone.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Building DealDome step by step
            </p>
          </div>

          <div className="space-y-8">
            <TimelineItem
              year="2022"
              title="DealDome Founded"
              description="Started with a vision to create the most trusted local marketplace for everyone."
              icon={<Calendar className="h-5 w-5" />}
            />
            <TimelineItem
              year="2023"
              title="Platform Launch"
              description="Officially launched DealDome with core categories and safety features."
              icon={<Award className="h-5 w-5" />}
            />
            <TimelineItem
              year="2023"
              title="Community Growth"
              description="Reached 10,000 active users and expanded to multiple cities."
              icon={<Users className="h-5 w-5" />}
            />
            <TimelineItem
              year="2024"
              title="Feature Expansion"
              description="Added advanced search, messaging system, and enhanced security features."
              icon={<Zap className="h-5 w-5" />}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary-70 to-primary-40">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join DealDome Today
          </h2>
          <p className="text-xl mb-8 opacity-90">
            {
              "Discover endless opportunities to buy, sell, and connect with your local community. Whether you're looking for your next car, dream home, or simply want to declutter, DealDome is here to help you succeed."
            }
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="outline" className="min-w-[160px]">
              <Search className="mr-2 h-4 w-4" />
              Start Browsing
            </Button>
            <Button
              size="lg"
              variant="default"
              className="min-w-[160px] border-white text-secondary-30 hover:bg-white hover:text-emerald-600 bg-white"
            >
              Post Your First Ad
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

interface TimelineItemProps {
  year: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

function TimelineItem({ year, title, description, icon }: TimelineItemProps) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center">
          {icon}
        </div>
        <div className="w-px h-8 bg-gray-300 mt-2"></div>
      </div>
      <div className="flex-1 pb-8">
        <div className="flex items-center gap-3 mb-2">
          <Badge
            variant="outline"
            className="bg-primary-20 text-primary-70 border-primary-20"
          >
            {year}
          </Badge>
          <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
        </div>
        <p className="text-gray-600">{description}</p>
      </div>
    </div>
  );
}
