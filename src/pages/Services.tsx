import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { BottomNav } from "@/components/navigation/BottomNav";
import { 
  Utensils,
  ShoppingCart,
  Pill,
  Truck,
  Wrench,
  Car,
  Home,
  Gift,
  Briefcase,
  Heart,
  GraduationCap,
  PawPrint,
  Camera,
  Scissors,
  Settings,
  Check,
  Clock,
  DollarSign
} from "lucide-react";
import { useState } from "react";

export default function Services() {
  const [activeServices, setActiveServices] = useState([
    "food", "grocery", "pharmacy"
  ]);

  const serviceCategories = [
    {
      id: "food",
      name: "Food Delivery",
      icon: Utensils,
      color: "food",
      description: "Deliver meals from restaurants",
      avgEarning: "₹15-25 per order",
      demand: "High",
      estimatedOrders: "8-12/day"
    },
    {
      id: "grocery",
      name: "Grocery Delivery", 
      icon: ShoppingCart,
      color: "grocery",
      description: "Deliver groceries & essentials",
      avgEarning: "₹20-35 per order",
      demand: "Medium",
      estimatedOrders: "4-8/day"
    },
    {
      id: "pharmacy",
      name: "Medicine Delivery",
      icon: Pill, 
      color: "pharmacy",
      description: "Deliver medicines & health products",
      avgEarning: "₹25-40 per order",
      demand: "Medium",
      estimatedOrders: "3-6/day"
    },
    {
      id: "courier",
      name: "Courier Services",
      icon: Truck,
      color: "courier", 
      description: "Pick up & deliver packages",
      avgEarning: "₹30-50 per order",
      demand: "Low",
      estimatedOrders: "2-5/day"
    },
    {
      id: "home-services",
      name: "Home Services",
      icon: Wrench,
      color: "services",
      description: "Connect customers with home repair",
      avgEarning: "₹100-200 per booking",
      demand: "Low",
      estimatedOrders: "1-3/day"
    },
    {
      id: "ride",
      name: "Ride Hailing", 
      icon: Car,
      color: "primary",
      description: "Transport passengers",
      avgEarning: "₹80-150 per ride",
      demand: "High",
      estimatedOrders: "6-10/day"
    },
    {
      id: "pet-care",
      name: "Pet Services",
      icon: PawPrint,
      color: "warning",
      description: "Pet sitting & walking services",
      avgEarning: "₹200-400 per session",
      demand: "Low",
      estimatedOrders: "1-2/day"
    },
    {
      id: "beauty",
      name: "Beauty Services",
      icon: Scissors,
      color: "destructive",
      description: "At-home beauty treatments",
      avgEarning: "₹300-600 per session",
      demand: "Medium",
      estimatedOrders: "2-4/day"
    }
  ];

  const toggleService = (serviceId: string) => {
    setActiveServices(prev => 
      prev.includes(serviceId) 
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "High": return "text-success bg-success/20";
      case "Medium": return "text-warning bg-warning/20";
      case "Low": return "text-muted-foreground bg-muted/20";
      default: return "text-muted-foreground bg-muted/20";
    }
  };

  return (
    <MobileLayout showHeader headerTitle="Service Categories">
      <div className="space-y-6 p-4">
        {/* Active Services Summary */}
        <Card className="border-primary/20 bg-gradient-primary/5 shadow-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Active Services</h3>
                <p className="text-sm text-muted-foreground">
                  {activeServices.length} services enabled
                </p>
              </div>
              <Badge variant="secondary" className="text-lg px-3 py-1">
                {activeServices.length}/8
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Service Cards */}
        <div className="space-y-4">
          {serviceCategories.map((service) => {
            const isActive = activeServices.includes(service.id);
            return (
              <Card 
                key={service.id}
                className={`transition-all duration-300 shadow-card hover:shadow-floating ${
                  isActive 
                    ? 'border-primary/30 bg-gradient-card' 
                    : 'border-border/30'
                }`}
              >
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    {/* Service Icon */}
                    <div className={`p-3 rounded-xl ${
                      isActive 
                        ? `bg-${service.color}/20` 
                        : 'bg-muted/40'
                    }`}>
                      <service.icon className={`h-6 w-6 ${
                        isActive 
                          ? `text-${service.color}` 
                          : 'text-muted-foreground'
                      }`} />
                    </div>

                    {/* Service Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold">{service.name}</h4>
                        <Switch
                          checked={isActive}
                          onCheckedChange={() => toggleService(service.id)}
                          className="data-[state=checked]:bg-success"
                        />
                      </div>
                      
                      <p className="text-sm text-muted-foreground">
                        {service.description}
                      </p>

                      {/* Service Stats */}
                      <div className="grid grid-cols-2 gap-3 mt-3">
                        <div className="flex items-center space-x-2">
                          <DollarSign className="h-4 w-4 text-earning" />
                          <span className="text-sm font-medium">{service.avgEarning}</span>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-primary" />
                          <span className="text-sm">{service.estimatedOrders}</span>
                        </div>
                      </div>

                      {/* Demand Badge */}
                      <div className="flex items-center justify-between pt-2">
                        <Badge className={getDemandColor(service.demand)}>
                          {service.demand} Demand
                        </Badge>
                        
                        {isActive && (
                          <div className="flex items-center space-x-1 text-success">
                            <Check className="h-4 w-4" />
                            <span className="text-sm font-medium">Active</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Service Performance Tip */}
        <Card className="border-warning/30 bg-warning/5">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <div className="p-2 bg-warning/20 rounded-lg">
                <Settings className="h-5 w-5 text-warning" />
              </div>
              <div>
                <h4 className="font-semibold text-warning mb-1">Pro Tip</h4>
                <p className="text-sm text-muted-foreground">
                  Enable multiple services to maximize your earning potential. 
                  Food delivery has highest demand during meal times, while courier 
                  services are steady throughout the day.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}