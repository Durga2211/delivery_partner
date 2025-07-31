import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { BottomNav } from "@/components/navigation/BottomNav";
import { 
  DollarSign, 
  Package, 
  Clock, 
  TrendingUp, 
  Bell,
  User,
  MapPin,
  Star,
  Utensils,
  ShoppingCart,
  Pill,
  Truck,
  Wrench,
  Car,
  Home,
  Gift,
  Briefcase,
  Plus
} from "lucide-react";

export default function Dashboard() {
  const [isOnline, setIsOnline] = useState(false);

  const stats = [
    { label: "Today's Earnings", value: "₹2,347", icon: DollarSign, color: "text-earning" },
    { label: "Total Deliveries", value: "23", icon: Package, color: "text-primary" },
    { label: "Hours Online", value: "8.2", icon: Clock, color: "text-services" },
    { label: "Weekly Earnings", value: "₹18,540", icon: TrendingUp, color: "text-warning" },
  ];

  const serviceCategories = [
    { 
      name: "Food Delivery", 
      icon: Utensils, 
      color: "food",
      orders: 12,
      earnings: "₹1,240",
      isActive: true 
    },
    { 
      name: "Grocery", 
      icon: ShoppingCart, 
      color: "grocery",
      orders: 8,
      earnings: "₹680",
      isActive: true 
    },
    { 
      name: "Pharmacy", 
      icon: Pill, 
      color: "pharmacy",
      orders: 5,
      earnings: "₹320",
      isActive: true 
    },
    { 
      name: "Courier", 
      icon: Truck, 
      color: "courier",
      orders: 3,
      earnings: "₹180",
      isActive: false 
    },
    { 
      name: "Home Services", 
      icon: Wrench, 
      color: "services",
      orders: 0,
      earnings: "₹0",
      isActive: false 
    },
    { 
      name: "Ride Hailing", 
      icon: Car, 
      color: "primary",
      orders: 0,
      earnings: "₹0",
      isActive: false 
    }
  ];

  const recentOrders = [
    { id: "#FD001", service: "Food", restaurant: "Pizza Corner", customer: "Rajesh K.", amount: "₹320", status: "delivered", type: "food" },
    { id: "#GR002", service: "Grocery", restaurant: "BigBasket", customer: "Priya S.", amount: "₹180", status: "delivered", type: "grocery" },
    { id: "#PH003", service: "Pharmacy", restaurant: "MedPlus", customer: "Amit P.", amount: "₹85", status: "delivered", type: "pharmacy" },
    { id: "#CR004", service: "Courier", restaurant: "Document Pickup", customer: "Suresh M.", amount: "₹120", status: "picked_up", type: "courier" },
  ];

  const getServiceColor = (type: string) => {
    const colors = {
      food: "bg-food/20 text-food",
      grocery: "bg-grocery/20 text-grocery", 
      pharmacy: "bg-pharmacy/20 text-pharmacy",
      courier: "bg-courier/20 text-courier"
    };
    return colors[type as keyof typeof colors] || "bg-primary/20 text-primary";
  };

  return (
    <MobileLayout>
      <div className="space-y-6 p-4 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              Good Morning!
            </h1>
            <p className="text-muted-foreground">Ready to earn across all services?</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-destructive rounded-full animate-bounce-in"></span>
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Online Status Toggle */}
        <Card className="border-2 border-dashed border-primary/20 bg-gradient-primary/5 shadow-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <h3 className="text-xl font-bold">
                  {isOnline ? "🟢 You're Online!" : "🔴 Go Online"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isOnline 
                    ? "Receiving orders from all services" 
                    : "Start receiving orders from multiple services"
                  }
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${isOnline ? 'bg-online animate-pulse' : 'bg-offline'}`} />
                <Switch
                  checked={isOnline}
                  onCheckedChange={setIsOnline}
                  className="data-[state=checked]:bg-online scale-125"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <Card key={index} className="border border-border/50 shadow-card hover:shadow-floating transition-all duration-300 animate-scale-in" style={{ animationDelay: `${index * 100}ms` }}>
              <CardContent className="p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-3 rounded-xl bg-gradient-card">
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Categories */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              Active Services
              <Badge variant="secondary">{serviceCategories.filter(s => s.isActive).length} Active</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-3">
            {serviceCategories.map((service, index) => (
              <div 
                key={index} 
                className={`relative p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer hover:scale-105 ${
                  service.isActive 
                    ? 'border-primary/30 bg-gradient-card shadow-button' 
                    : 'border-border/30 bg-muted/20'
                }`}
              >
                <div className="flex flex-col items-center space-y-2">
                  <div className={`p-3 rounded-lg ${service.isActive ? `bg-${service.color}/20` : 'bg-muted/40'}`}>
                    <service.icon className={`h-6 w-6 ${service.isActive ? `text-${service.color}` : 'text-muted-foreground'}`} />
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-sm">{service.name}</h4>
                    {service.isActive ? (
                      <div className="space-y-1">
                        <p className="text-xs text-earning font-bold">{service.earnings}</p>
                        <p className="text-xs text-muted-foreground">{service.orders} orders</p>
                      </div>
                    ) : (
                      <Button size="sm" variant="outline" className="mt-2 text-xs">
                        <Plus className="h-3 w-3 mr-1" />
                        Enable
                      </Button>
                    )}
                  </div>
                </div>
                {service.isActive && (
                  <div className="absolute top-2 right-2">
                    <div className="w-2 h-2 bg-online rounded-full animate-pulse"></div>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Button variant="mobile" size="mobile" className="h-20 flex-col bg-gradient-primary">
            <MapPin className="h-6 w-6 mb-2" />
            Live Map
          </Button>
          <Button variant="outline" size="mobile" className="h-20 flex-col border-2">
            <Star className="h-6 w-6 mb-2" />
            Rating: 4.8⭐
          </Button>
        </div>

        {/* Recent Orders */}
        <Card className="shadow-card">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              Recent Multi-Service Orders
              <Button variant="ghost" size="sm">View All</Button>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-4 bg-gradient-card rounded-xl shadow-button hover:shadow-floating transition-all duration-300">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-sm">{order.id}</span>
                    <Badge className={getServiceColor(order.type)}>
                      {order.service}
                    </Badge>
                    <span className={`px-2 py-1 ${
                      order.status === 'delivered' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-pending/20 text-pending'
                    } text-xs rounded-full font-medium`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">{order.restaurant}</p>
                  <p className="text-xs text-muted-foreground">To: {order.customer}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-earning text-lg">{order.amount}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}