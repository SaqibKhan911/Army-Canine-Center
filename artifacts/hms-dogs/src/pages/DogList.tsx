import { useState, useMemo } from "react";
import { Link } from "wouter";
import { useDogRecords } from "@/hooks/useDogRecords";
import { GlassCard } from "@/components/GlassCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Download, Upload, Plus, Activity, Heart, ShieldAlert } from "lucide-react";
import { formatDate } from "@/lib/dogUtils";
import { motion } from "framer-motion";

export default function DogList() {
  const { dogs, setDogs } = useDogRecords();
  const [search, setSearch] = useState("");

  const filteredDogs = useMemo(() => {
    const s = search.toLowerCase();
    return dogs.filter(
      (d) =>
        d.biodata.name.toLowerCase().includes(s) ||
        d.biodata.dogId.toLowerCase().includes(s) ||
        d.biodata.breed.toLowerCase().includes(s)
    );
  }, [dogs, search]);

  const handleExport = () => {
    const dataStr = JSON.stringify(dogs, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hms_k9_backup_${new Date().toISOString().split("T")[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const imported = JSON.parse(event.target?.result as string);
        if (Array.isArray(imported)) {
          setDogs(imported);
          alert("Data imported successfully");
        }
      } catch {
        alert("Failed to parse file. Invalid format.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="p-6 md:p-8 max-w-6xl mx-auto space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">K9 Roster</h1>
          <p className="text-muted-foreground">Manage and search all registered medical records.</p>
        </div>
        <div className="flex items-center gap-3">
          <input type="file" id="import-file" className="hidden" accept=".json" onChange={handleImport} />
          <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground" onClick={() => document.getElementById("import-file")?.click()} data-testid="button-import">
            <Upload className="w-4 h-4 mr-2" /> Import
          </Button>
          <Button variant="outline" className="border-border text-muted-foreground hover:text-foreground" onClick={handleExport} data-testid="button-export">
            <Download className="w-4 h-4 mr-2" /> Export
          </Button>
          <Link href="/dogs/new">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg border-0" data-testid="button-new-entry">
              <Plus className="w-4 h-4 mr-2" /> New Entry
            </Button>
          </Link>
        </div>
      </div>

      <GlassCard className="p-2 flex items-center">
        <Search className="w-5 h-5 text-muted-foreground ml-3 mr-2 flex-shrink-0" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by Name, ID, or Breed..."
          className="border-0 bg-transparent shadow-none text-foreground focus-visible:ring-0 placeholder:text-muted-foreground text-base py-6"
          data-testid="input-search"
        />
      </GlassCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDogs.length === 0 ? (
          <div className="col-span-full py-12 text-center text-muted-foreground">
            <ShieldAlert className="w-12 h-12 mx-auto mb-4 opacity-40" />
            <p className="text-lg">No records found matching your criteria.</p>
          </div>
        ) : (
          filteredDogs.map((dog, i) => (
            <motion.div
              key={dog.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
            >
              <Link href={`/dogs/${dog.id}`}>
                <GlassCard
                  className="transition-all cursor-pointer group h-full flex flex-col relative overflow-hidden hover:shadow-lg"
                  data-testid={`card-dog-${dog.id}`}
                >
                  <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Activity className="w-24 h-24 text-primary" />
                  </div>
                  
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                      <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{dog.biodata.name || "Unnamed"}</h3>
                      <p className="text-primary font-mono text-sm">{dog.biodata.dogId || "No ID"}</p>
                    </div>
                    {dog.summary.diagnosis && (
                      <div className="bg-rose-500/10 text-rose-500 border border-rose-500/30 text-xs px-2 py-1 rounded font-medium">
                        Active Case
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2 text-sm text-muted-foreground relative z-10 flex-1">
                    <div className="flex justify-between pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                      <span>Breed</span>
                      <span className="text-foreground font-medium">{dog.biodata.breed || "-"}</span>
                    </div>
                    <div className="flex justify-between pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                      <span>Age</span>
                      <span className="text-foreground font-medium">
                        {[dog.biodata.age_years ? `${dog.biodata.age_years}Y` : "", dog.biodata.age_months ? `${dog.biodata.age_months}M` : ""].filter(Boolean).join(" ") || "-"}
                      </span>
                    </div>
                    <div className="flex justify-between pb-2">
                      <span>Specialty</span>
                      <span className="text-foreground font-medium">{dog.biodata.training || "-"}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 text-xs text-muted-foreground flex justify-between items-center relative z-10" style={{ borderTop: "1px solid var(--divider)" }}>
                    <span>Updated {formatDate(dog.updatedAt)}</span>
                    <Heart className="w-4 h-4 text-rose-400/60" />
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))
        )}
      </div>
    </motion.div>
  );
}
