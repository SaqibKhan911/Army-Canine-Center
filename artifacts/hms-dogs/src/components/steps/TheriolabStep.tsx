import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";

const semenColorOptions = [
  "0 – Clear, Watery (Azoospermia / Prostatic Fluid Only)",
  "1 – Slightly Cloudy (Oligospermia)",
  "2 – Cloudy / Thin Milky (Moderate Concentration)",
  "3 – Milky (Good Concentration / Normal Fertile Range)",
  "4 – Thick Milky / Creamy (Very High Concentration)",
];

const spermMotilityOptions = [
  "≥70% Motile — Normal Fertility",
  "<70% Motile — Low Fertility",
  "No Motility — No Fertility",
  "Progressive (Forward Movement) — Good Fertilization",
  "Non-Progressive — Poor Fertilization",
];

const spermConcentrationOptions = [
  "High - Normal Sperm",
  "Low — Oligospermia",
  "Absent — Azoospermia",
];

const spermMorphologyOptions = [
  "≥80% Normal — Good Semen",
  "<80% Normal — Teratospermia",
];

const vaginalCytologyOptions = [
  "Anestrus — Parabasal cells, no RBCs",
  "Proestrus (Early) — Increasing RBCs, parabasal + intermediate cells",
  "Proestrus (Late) — High RBCs, intermediate cells, few superficial cells",
  "Estrus (Heat Phase) — ≥80–90% cornified superficial cells, RBCs absent",
  "Diestrus — Dec cornified cells, return of parabasal + neutrophils",
  "Metestrus / Early Diestrus — Neutrophils present, mixed epithelial cells",
];

export function TheriolabStep() {
  const { control, register } = useFormContext<DogRecord>();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>
        Therio Lab Test
      </h2>

      {/* Semen Evaluation */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Semen Evaluation (SEMEN EVAL)</h3>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Macroscopic Eval</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <FormField control={control} name="theriolab.semen_volume"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Volume — 2nd Fraction (mL)</FormLabel>
                <FormControl>
                  <Input placeholder="Normal: 0.5 – 5 mL" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField control={control} name="theriolab.semen_color"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Color / Concentration Grade</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select grade" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {semenColorOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField control={control} name="theriolab.semen_ph"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">pH</FormLabel>
                <FormControl>
                  <Input placeholder="Normal: 6.2 – 6.8" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Microscopic Eval</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField control={control} name="theriolab.sperm_motility"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Sperm Motility</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select result" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {spermMotilityOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField control={control} name="theriolab.sperm_concentration"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Sperm Concentration</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select result" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {spermConcentrationOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField control={control} name="theriolab.sperm_morphology"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Sperm Morphology</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select result" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {spermMorphologyOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      {/* Vaginal Cytology */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Vaginal Cytology</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField control={control} name="theriolab.vaginal_cytology"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Cytology Stage</FormLabel>
                <Select onValueChange={field.onChange} value={field.value}>
                  <FormControl><SelectTrigger><SelectValue placeholder="Select stage" /></SelectTrigger></FormControl>
                  <SelectContent>
                    {vaginalCytologyOptions.map(o => <SelectItem key={o} value={o}>{o}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <h3 className="text-lg font-semibold text-primary mt-6 mb-4">Artificial Insemination (AI)</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField control={control} name="theriolab.ai_stud"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Stud</FormLabel>
                <FormControl><Input placeholder="Stud name / ID" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField control={control} name="theriolab.ai_female"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Female Dog</FormLabel>
                <FormControl><Input placeholder="Female dog name / ID" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField control={control} name="theriolab.ai_date"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">AI Date</FormLabel>
                <FormControl><Input type="date" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField control={control} name="theriolab.ai_result"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-muted-foreground">Result</FormLabel>
                <FormControl><Input placeholder="e.g. Successful / Pending / Failed" {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>
    </div>
  );
}
