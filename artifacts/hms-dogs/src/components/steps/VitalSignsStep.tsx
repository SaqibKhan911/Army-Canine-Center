import { useFormContext, useWatch } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { DogRecord } from "@/hooks/useDogRecords";
import { isOutOfRange, abnormalInput, abnormalSelect, abnormalLabel, abnormalDesc } from "@/utils/normalRanges";

function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
}

const pulseValues = range(40, 220);
const respValues = range(0, 60);
const crtValues = range(1, 8);

const selectFields = [
  {
    name: "vitalSigns.pulse" as const,
    label: "Pulse (bpm)",
    options: pulseValues,
    description: "Normal: 60–120",
    placeholder: "Select pulse",
    min: 60, max: 120,
  },
  {
    name: "vitalSigns.resp" as const,
    label: "Respiration (breaths/min)",
    options: respValues,
    description: "Normal: 15–30",
    placeholder: "Select respiration",
    min: 15, max: 30,
  },
  {
    name: "vitalSigns.crt" as const,
    label: "CRT (seconds)",
    options: crtValues,
    description: "Normal: < 2",
    placeholder: "Select CRT",
    min: undefined, max: 2,
  },
];

export function VitalSignsStep() {
  const { control } = useFormContext<DogRecord>();
  const tempVal = useWatch({ control, name: "vitalSigns.temp" });
  const tempAbnormal = isOutOfRange(tempVal, { min: 101, max: 102.5 });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>
        Vital Signs
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Temperature — free input */}
        <FormField
          control={control}
          name="vitalSigns.temp"
          render={({ field }) => (
            <FormItem>
              <FormLabel className={tempAbnormal ? abnormalLabel : "text-muted-foreground"}>
                Temperature (°F){tempAbnormal && " ⚠"}
              </FormLabel>
              <FormControl>
                <Input
                  type="number"
                  step="0.1"
                  placeholder="e.g. 101.5"
                  {...field}
                  className={tempAbnormal ? abnormalInput : ""}
                />
              </FormControl>
              <FormDescription className={tempAbnormal ? abnormalDesc : "text-muted-foreground"}>
                Normal: 101–102.5{tempAbnormal && " — Abnormal!"}
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Select fields — Pulse, Resp, CRT */}
        {selectFields.map(({ name, label, options, description, placeholder, min, max }) => (
          <FormField
            key={name}
            control={control}
            name={name}
            render={({ field }) => {
              const abnormal = isOutOfRange(field.value, { min, max });
              return (
                <FormItem>
                  <FormLabel className={abnormal ? abnormalLabel : "text-muted-foreground"}>
                    {label}{abnormal && " ⚠"}
                  </FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger className={abnormal ? abnormalSelect : ""}>
                        <SelectValue placeholder={placeholder} />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="max-h-60">
                      {options.map(v => (
                        <SelectItem key={v} value={String(v)}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormDescription className={abnormal ? abnormalDesc : "text-muted-foreground"}>
                    {description}{abnormal && " — Abnormal!"}
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              );
            }}
          />
        ))}
      </div>
    </div>
  );
}
