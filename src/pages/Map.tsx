import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { BottomNav } from "@/components/navigation/BottomNav";
import { 
  Navigation, 
  MapPin, 
  Phone, 
  Clock,
  Route,
  Locate
} from "lucide-react";

export default function Map() {
  return (
    <MobileLayout showHeader headerTitle="Navigation">
      <div className="relative h-[calc(100vh-8rem)]">
        {/* Mock Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-slate-800 dark:to-slate-900">
          <div className="absolute inset-0 opacity-20">
            {/* Grid pattern to simulate map */}
            <div className="grid grid-cols-8 grid-rows-12 h-full">
              {Array.from({ length: 96 }).map((_, i) => (
                <div key={i} className="border border-gray-300/30"></div>
              ))}
            </div>
          </div>
          
          {/* Mock route line */}
          <svg className="absolute inset-0 w-full h-full">
            <path
              d="M 60 200 Q 150 180 240 220 T 320 300"
              stroke="hsl(219 78% 58%)"
              strokeWidth="4"
              fill="none"
              strokeDasharray="8 4"
              className="animate-pulse"
            />
          </svg>
          
          {/* Location markers */}
          <div className="absolute top-1/4 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-destructive rounded-full border-2 border-white shadow-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div className="text-xs font-semibold bg-white px-2 py-1 rounded shadow-lg mt-1 text-center">
              Restaurant
            </div>
          </div>
          
          <div className="absolute top-2/3 right-1/3 transform translate-x-1/2 -translate-y-1/2">
            <div className="w-6 h-6 bg-success rounded-full border-2 border-white shadow-lg flex items-center justify-center">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
            <div className="text-xs font-semibold bg-white px-2 py-1 rounded shadow-lg mt-1 text-center">
              Customer
            </div>
          </div>
          
          {/* Current location */}
          <div className="absolute bottom-1/3 left-1/3 transform -translate-x-1/2 -translate-y-1/2">
            <div className="w-8 h-8 bg-primary rounded-full border-4 border-white shadow-lg flex items-center justify-center animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Map Controls */}
        <div className="absolute top-4 right-4 space-y-2">
          <Button size="icon" variant="secondary" className="shadow-lg">
            <Locate className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation Card */}
        <div className="absolute bottom-4 left-4 right-4">
          <Card className="shadow-xl border-0 bg-card/95 backdrop-blur-sm">
            <CardContent className="p-4 space-y-4">
              {/* Current Destination */}
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-destructive/20 rounded-lg flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-destructive" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Pizza Palace</h3>
                  <p className="text-sm text-muted-foreground">Shop 12, MG Road, Sector 14</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-sm">1.2 km</p>
                  <p className="text-xs text-muted-foreground">5 mins</p>
                </div>
              </div>

              {/* Route Info */}
              <div className="flex items-center justify-between p-3 bg-primary/10 rounded-lg">
                <div className="flex items-center space-x-2">
                  <Route className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium">Fastest Route</span>
                </div>
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>8 mins total</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button variant="outline" size="sm" className="flex-1">
                  <Phone className="h-4 w-4 mr-2" />
                  Call
                </Button>
                <Button size="sm" className="flex-2">
                  <Navigation className="h-4 w-4 mr-2" />
                  Start Navigation
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Speed and Direction */}
        <div className="absolute top-4 left-4">
          <Card className="shadow-lg border-0 bg-card/95 backdrop-blur-sm">
            <CardContent className="p-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">25</div>
                <div className="text-xs text-muted-foreground">km/h</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}