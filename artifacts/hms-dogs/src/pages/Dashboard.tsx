import { useDogRecords } from "@/hooks/useDogRecords";
import { GlassCard } from "@/components/GlassCard";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus, Activity, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { motion } from "framer-motion";
import { formatDate } from "@/lib/dogUtils";

export default function Dashboard() {
  const { dogs } = useDogRecords();

  const totalDogs = dogs.length;
  const activeCases = dogs.filter(d => d.summary.diagnosis && (!d.summary.completed)).length;
  const recentlyAdded = [...dogs].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  const stats = [
    { label: "Total K9 Strength", value: totalDogs, icon: ShieldCheck, color: "text-blue-500" },
    { label: "Active Medical Cases", value: activeCases, icon: Activity, color: "text-rose-500" },
    { label: "Recent Checkups", value: Math.min(totalDogs, 12), icon: Stethoscope, color: "text-cyan-500" },
    { label: "Healthy Status", value: totalDogs - activeCases, icon: HeartPulse, color: "text-emerald-500" }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 md:p-8 max-w-6xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">K9 HMS</h1>
          <p className="text-muted-foreground">K9 Hospital Management System — Overview</p>
        </div>
        <Link href="/dogs/new">
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg border-0 h-12 px-6 text-base"
            data-testid="button-add-new-record"
          >
            <Plus className="w-5 h-5 mr-2" /> Add New K9 Record
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <GlassCard className="flex items-center p-6 gap-4">
                <div className={`p-4 rounded-full bg-primary/10 border border-primary/20 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground tracking-tight">{stat.value}</p>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-foreground border-b border-border pb-2 inline-block">Recently Updated Profiles</h2>
            <Link href="/dogs">
              <Button variant="link" className="text-primary hover:text-primary/80">View All</Button>
            </Link>
          </div>
          
          <div className="flex flex-col gap-4">
            {recentlyAdded.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">No records found. Add a K9 unit to get started.</div>
            ) : (
              recentlyAdded.map(dog => (
                <Link key={dog.id} href={`/dogs/${dog.id}`}>
                  <div
                    className="flex items-center justify-between p-4 rounded-xl transition-colors cursor-pointer group"
                    style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
                    data-testid={`link-dog-profile-${dog.id}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-primary font-bold">
                        {dog.biodata.name?.charAt(0) || "K"}
                      </div>
                      <div>
                        <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{dog.biodata.name || "Unnamed"}</h3>
                        <p className="text-sm text-muted-foreground">{dog.biodata.dogId || "No ID"} · {dog.biodata.breed || "Unknown breed"}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-muted-foreground">{formatDate(dog.updatedAt)}</p>
                      {dog.summary.diagnosis && (
                        <span className="text-xs text-rose-500 bg-rose-500/10 px-2 py-1 rounded mt-1 inline-block border border-rose-500/20">
                          Active Case
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <h2 className="text-xl font-bold text-foreground border-b border-border pb-2 mb-6">System Status</h2>
          <div className="space-y-5">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Database Synchronization</span>
                <span className="text-muted-foreground text-xs">Offline</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Local Storage</span>
                <span className="text-emerald-500 font-medium">Ready</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-full rounded-full" />
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Local Storage Capacity</span>
                <span className="text-primary font-medium">Good</span>
              </div>
              <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[15%] rounded-full" />
              </div>
            </div>

            <div className="mt-6 p-4 rounded-xl" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
              <ShieldCheck className="w-7 h-7 text-primary mb-2" />
              <h3 className="font-bold text-foreground text-sm mb-1">Military Grade Protocol</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All data is stored locally on this device. No external transmission occurs without explicit export actions.
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </motion.div>
  );
}
