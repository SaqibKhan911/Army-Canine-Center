import { useFormContext, useWatch } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";

const GESTATION_MIN = 58;
const GESTATION_MAX = 63;

function fmt(d: Date) {
  return d.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

function calcPregnancyInfo(matingDate: string, daysPregnant: string) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (matingDate) {
    const mating = new Date(matingDate);
    mating.setHours(0, 0, 0, 0);
    const elapsed = Math.max(0, Math.floor((today.getTime() - mating.getTime()) / 86400000));
    const remMin = Math.max(0, GESTATION_MIN - elapsed);
    const remMax = Math.max(0, GESTATION_MAX - elapsed);
    const dueEarly = new Date(mating.getTime() + GESTATION_MIN * 86400000);
    const dueLate  = new Date(mating.getTime() + GESTATION_MAX * 86400000);
    return { days: elapsed, remMin, remMax, dueEarly: fmt(dueEarly), dueLate: fmt(dueLate) };
  }

  if (daysPregnant) {
    const elapsed = parseInt(daysPregnant, 10);
    if (!isNaN(elapsed)) {
      const remMin = Math.max(0, GESTATION_MIN - elapsed);
      const remMax = Math.max(0, GESTATION_MAX - elapsed);
      const dueEarly = new Date(today.getTime() + remMin * 86400000);
      const dueLate  = new Date(today.getTime() + remMax * 86400000);
      return { days: elapsed, remMin, remMax, dueEarly: fmt(dueEarly), dueLate: fmt(dueLate) };
    }
  }

  return null;
}

export function UltrasoundStep() {
  const { control } = useFormContext<DogRecord>();

  const reproductive = useWatch({ control, name: "ultrasound.reproductive" });
  const matingDate   = useWatch({ control, name: "ultrasound.pregnancy_mating_date" });
  const daysPregnant = useWatch({ control, name: "ultrasound.pregnancy_days" });

  const isPregnant = reproductive === "Pregnant";
  const info = isPregnant ? calcPregnancyInfo(matingDate, daysPregnant) : null;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>Ultrasound Findings</h2>
      
      {/* Reproductive — standalone row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="ultrasound.reproductive"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Reproductive</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Pregnant">Pregnant</SelectItem>
                  <SelectItem value="Abnormal">Abnormal</SelectItem>
                  <SelectItem value="Not Examined">Not Examined</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      {/* Pregnancy Details — shown only when Pregnant, right after Reproductive */}
      {isPregnant && (
        <div className="rounded-xl p-4 mt-2" style={{ border: "1px solid var(--divider)", background: "var(--glass-bg)" }}>
          <h3 className="text-base font-semibold text-primary mb-4">Pregnancy Details</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField
              control={control}
              name="ultrasound.pregnancy_mating_date"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground">Mating / LH Surge Date</FormLabel>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name="ultrasound.pregnancy_days"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground">Days Pregnant (from scan)</FormLabel>
                  <FormControl>
                    <Input
                      type="number"
                      min={1}
                      max={63}
                      placeholder="e.g. 35"
                      {...field}
                      disabled={!!matingDate}
                    />
                  </FormControl>
                  {matingDate && (
                    <p className="text-xs text-muted-foreground mt-1">Auto-calculated from mating date</p>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

          {info && (
            <div className="grid grid-cols-3 gap-3 mt-4">
              <div className="rounded-lg p-3 text-center" style={{ background: "rgba(var(--primary-rgb),0.08)" }}>
                <p className="text-xs text-muted-foreground mb-1">Days Pregnant</p>
                <p className="text-2xl font-bold text-primary">{info.days}</p>
                <p className="text-xs text-muted-foreground">of 58 – 63 days</p>
              </div>
              <div className="rounded-lg p-3 text-center" style={{ background: "rgba(var(--primary-rgb),0.08)" }}>
                <p className="text-xs text-muted-foreground mb-1">Days Remaining</p>
                <p className="text-xl font-bold text-primary">
                  {info.remMin === info.remMax ? info.remMin : `${info.remMin} – ${info.remMax}`}
                </p>
                <p className="text-xs text-muted-foreground">days left</p>
              </div>
              <div className="rounded-lg p-3 text-center" style={{ background: "rgba(var(--primary-rgb),0.08)" }}>
                <p className="text-xs text-muted-foreground mb-1">Expected Whelping</p>
                <p className="text-sm font-bold text-primary">{info.dueEarly}</p>
                <p className="text-xs text-muted-foreground">to</p>
                <p className="text-sm font-bold text-primary">{info.dueLate}</p>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="ultrasound.liver"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Liver</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Enlarged">Enlarged</SelectItem>
                  <SelectItem value="Fatty">Fatty</SelectItem>
                  <SelectItem value="Cirrhotic">Cirrhotic</SelectItem>
                  <SelectItem value="Not Examined">Not Examined</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="ultrasound.kidney"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Kidney</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Enlarged">Enlarged</SelectItem>
                  <SelectItem value="Cysts">Cysts</SelectItem>
                  <SelectItem value="Calculi">Calculi</SelectItem>
                  <SelectItem value="Not Examined">Not Examined</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="ultrasound.spleen"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Spleen</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Enlarged">Enlarged</SelectItem>
                  <SelectItem value="Lesion">Lesion</SelectItem>
                  <SelectItem value="Not Examined">Not Examined</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="ultrasound.git"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">GIT</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select GIT status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Inflamation">Inflamation</SelectItem>
                  <SelectItem value="Foreign Body">Foreign Body</SelectItem>
                  <SelectItem value="Constipation / Blockage">Constipation / Blockage</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="ultrasound.urinary_bladder"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Urinary Bladder</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Normal">Normal</SelectItem>
                  <SelectItem value="Filled">Filled</SelectItem>
                  <SelectItem value="Empty">Empty</SelectItem>
                  <SelectItem value="Stones">Stones</SelectItem>
                  <SelectItem value="UTI">UTI</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <div className="pt-2" style={{ borderTop: "1px solid var(--divider)" }}>
        <h3 className="text-base font-semibold text-primary mb-4">Reproductive</h3>
        <FormField
          control={control}
          name="ultrasound.reproductive_notes"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <Textarea {...field} className="min-h-[100px]" placeholder="Reproductive findings / details..." />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={control}
        name="ultrasound.notes"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-muted-foreground">Ultrasound Notes</FormLabel>
            <FormControl>
              <Textarea {...field} className="min-h-[100px]" placeholder="Detailed ultrasound findings..." />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
