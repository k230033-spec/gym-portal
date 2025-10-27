import { Header } from "@/components/Header";
import { DashboardStats } from "@/components/DashboardStats";
import { ClassSchedule } from "@/components/ClassSchedule";
import { MembersList } from "@/components/MembersList";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-foreground mb-2">Dashboard Overview</h2>
          <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
        </div>
        
        <div className="space-y-8">
          <DashboardStats />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <ClassSchedule />
            <MembersList />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
