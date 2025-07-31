import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MobileLayout } from "@/components/layout/MobileLayout";
import { BottomNav } from "@/components/navigation/BottomNav";
import { 
  Phone, 
  MessageCircle, 
  HelpCircle, 
  FileText,
  ChevronRight,
  Clock,
  Shield,
  AlertCircle,
  CheckCircle
} from "lucide-react";

export default function Support() {
  const faqs = [
    {
      question: "How do I update my delivery status?",
      answer: "Use the status buttons in the active order screen to update your progress.",
      category: "orders"
    },
    {
      question: "When will I receive my payment?",
      answer: "Payments are processed weekly on Fridays. You can withdraw anytime after earning ₹500.",
      category: "payments"
    },
    {
      question: "What if the customer is not available?",
      answer: "Try calling the customer. If still unreachable, contact support for guidance.",
      category: "delivery"
    },
    {
      question: "How to report an issue with an order?",
      answer: "Use the 'Report Issue' button in the order details or contact support directly.",
      category: "issues"
    },
    {
      question: "Can I take a break during my shift?",
      answer: "Yes, you can go offline anytime. Toggle your status to offline in the dashboard.",
      category: "general"
    }
  ];

  const supportOptions = [
    {
      title: "Call Support",
      description: "Speak with our support team",
      icon: Phone,
      action: "call",
      urgent: true,
      available: "24/7"
    },
    {
      title: "Live Chat",
      description: "Chat with support representative",
      icon: MessageCircle,
      action: "chat",
      urgent: false,
      available: "6 AM - 10 PM"
    },
    {
      title: "Report Issue",
      description: "Report delivery or app issues",
      icon: AlertCircle,
      action: "report",
      urgent: false,
      available: "Anytime"
    }
  ];

  const handleSupportAction = (action: string) => {
    switch (action) {
      case 'call':
        // In a real app, this would initiate a call
        window.open('tel:+918045671234');
        break;
      case 'chat':
        // In a real app, this would open a chat widget
        console.log('Opening chat...');
        break;
      case 'report':
        // In a real app, this would open a report form
        console.log('Opening report form...');
        break;
    }
  };

  return (
    <MobileLayout showHeader headerTitle="Support & Help">
      <div className="space-y-6 p-4">
        {/* Quick Support Actions */}
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">Need Help?</h2>
          {supportOptions.map((option, index) => (
            <Card 
              key={index} 
              className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                option.urgent ? 'border-destructive/30 bg-destructive/5' : ''
              }`}
              onClick={() => handleSupportAction(option.action)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className={`p-3 rounded-lg ${
                    option.urgent 
                      ? 'bg-destructive/20 text-destructive' 
                      : 'bg-primary/20 text-primary'
                  }`}>
                    <option.icon className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold flex items-center">
                      {option.title}
                      {option.urgent && (
                        <span className="ml-2 px-2 py-1 bg-destructive/20 text-destructive text-xs rounded-full">
                          Urgent
                        </span>
                      )}
                    </h3>
                    <p className="text-sm text-muted-foreground">{option.description}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      <Clock className="h-3 w-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{option.available}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* App Status */}
        <Card className="border-success/30 bg-success/5">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-success/20 rounded-lg">
                <CheckCircle className="h-5 w-5 text-success" />
              </div>
              <div>
                <h3 className="font-semibold text-success">All Systems Operational</h3>
                <p className="text-sm text-muted-foreground">App and services are running normally</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Frequently Asked Questions */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center">
              <HelpCircle className="h-5 w-5 mr-2" />
              Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-border/50 rounded-lg p-3 space-y-2">
                <h4 className="font-semibold text-sm">{faq.question}</h4>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Links */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Resources</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-accent/20 rounded-lg cursor-pointer hover:bg-accent/30 transition-colors">
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-primary" />
                <span className="font-medium">Delivery Guidelines</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-accent/20 rounded-lg cursor-pointer hover:bg-accent/30 transition-colors">
              <div className="flex items-center space-x-3">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-medium">Safety Tips</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-accent/20 rounded-lg cursor-pointer hover:bg-accent/30 transition-colors">
              <div className="flex items-center space-x-3">
                <HelpCircle className="h-5 w-5 text-primary" />
                <span className="font-medium">Terms & Conditions</span>
              </div>
              <ChevronRight className="h-5 w-5 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>

        {/* Emergency Contact */}
        <Card className="border-destructive/30 bg-destructive/5">
          <CardContent className="p-4 text-center">
            <AlertCircle className="h-8 w-8 text-destructive mx-auto mb-2" />
            <h3 className="font-semibold text-destructive mb-2">Emergency Support</h3>
            <p className="text-sm text-muted-foreground mb-4">
              For urgent safety issues or emergencies
            </p>
            <Button variant="destructive" size="mobile" className="w-full">
              <Phone className="h-5 w-5 mr-2" />
              Emergency Helpline
            </Button>
          </CardContent>
        </Card>
      </div>
      <BottomNav />
    </MobileLayout>
  );
}