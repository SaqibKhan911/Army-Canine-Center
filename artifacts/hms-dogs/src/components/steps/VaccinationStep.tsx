import { useFormContext, useFieldArray } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { DogRecord } from "@/hooks/useDogRecords";

const vaccineOptions = ["Canishot", "Hipradog / Etadex", "Other"];
const dewormingOptions = ["Zental", "Katrix", "Other"];

const vaccineRows = [
  { key: "wk6", label: "Week 6" },
  { key: "wk9", label: "Week 9" },
  { key: "wk12", label: "Week 12" },
  { key: "wk15", label: "Week 15" },
] as const;

export function VaccinationStep() {
  const { control } = useFormContext<DogRecord>();

  const { fields: annualFields, append: appendAnnual, remove: removeAnnual } = useFieldArray({
    control,
    name: "vaccination.annuals",
  });

  const { fields: monthFields, append: appendMonth, remove: removeMonth } = useFieldArray({
    control,
    name: "vaccination.monthVaccinations",
  });

  const { fields: dwMonthFields, append: appendDwMonth, remove: removeDwMonth } = useFieldArray({
    control,
    name: "vaccination.dewormingMonths",
  });


  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>
        Prophylaxis
      </h2>

      {/* Vaccination Schedule — fixed rows */}
      <div className="space-y-3">
        <h3 className="text-base font-semibold text-primary">Vaccination Schedule</h3>

        {vaccineRows.map(({ key, label }) => (
          <div
            key={key}
            className="grid grid-cols-1 md:grid-cols-[120px_80px_1fr_1fr] items-center gap-3 p-4 rounded-lg"
            style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
          >
            <span className="font-medium text-foreground">{label}</span>

            <FormField
              control={control}
              name={`vaccination.${key}.done`}
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel className="font-normal text-muted-foreground">Done</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.${key}.vaccine`}
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select vaccine" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {vaccineOptions.map(v => (
                        <SelectItem key={v} value={v}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.${key}.date`}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        ))}
      </div>

      {/* Annual Vaccination — dynamic rows */}
      <div className="space-y-3 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-primary">Annual Vaccination</h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => appendAnnual({ done: false, date: "", vaccine: "" })}
            className="flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Year
          </Button>
        </div>

        {annualFields.length === 0 && (
          <p className="text-sm text-muted-foreground italic">No annual entries yet. Click "Add Year" to add one.</p>
        )}

        {annualFields.map((field, index) => (
          <div
            key={field.id}
            className="grid grid-cols-1 md:grid-cols-[120px_80px_1fr_1fr_40px] items-center gap-3 p-4 rounded-lg"
            style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
          >
            <span className="font-medium text-foreground">Year {index + 1}</span>

            <FormField
              control={control}
              name={`vaccination.annuals.${index}.done`}
              render={({ field: f }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox checked={f.value} onCheckedChange={f.onChange} />
                  </FormControl>
                  <FormLabel className="font-normal text-muted-foreground">Done</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.annuals.${index}.vaccine`}
              render={({ field: f }) => (
                <FormItem>
                  <Select onValueChange={f.onChange} value={f.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select vaccine" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {vaccineOptions.map(v => (
                        <SelectItem key={v} value={v}>{v}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.annuals.${index}.date`}
              render={({ field: f }) => (
                <FormItem>
                  <FormControl>
                    <Input type="date" {...f} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => removeAnnual(index)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>

      {/* Deworming Section */}
      <div className="space-y-3 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
        <h3 className="text-base font-semibold text-primary">Deworming</h3>

        {([
          { key: "dw3", label: "Week 3" },
          { key: "dw6", label: "Week 6" },
          { key: "dw9", label: "Week 9" },
          { key: "dw12", label: "Week 12" },
        ] as const).map(({ key, label }) => (
          <div
            key={key}
            className="grid grid-cols-1 md:grid-cols-[120px_80px_1fr_1fr] items-center gap-3 p-4 rounded-lg"
            style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
          >
            <span className="font-medium text-foreground">{label}</span>

            <FormField
              control={control}
              name={`vaccination.${key}.done`}
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel className="font-normal text-muted-foreground">Done</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.${key}.medicine`}
              render={({ field }) => (
                <FormItem>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select medicine" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {dewormingOptions.map(d => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.${key}.date`}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        ))}
      </div>

      {/* Deworming Monthly — dynamic rows, 3-month gap starting from Month 3 */}
      <div className="space-y-3 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-primary">Deworming (Monthly)</h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => appendDwMonth({ done: false, date: "", medicine: "" })}
            className="flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Month
          </Button>
        </div>

        {dwMonthFields.length === 0 && (
          <p className="text-sm text-muted-foreground italic">No entries yet. Click "Add Month" to add one.</p>
        )}

        {dwMonthFields.map((field, index) => (
          <div
            key={field.id}
            className="grid grid-cols-1 md:grid-cols-[120px_80px_1fr_1fr_40px] items-center gap-3 p-4 rounded-lg"
            style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
          >
            <span className="font-medium text-foreground">Month {(index + 2) * 3}</span>

            <FormField
              control={control}
              name={`vaccination.dewormingMonths.${index}.done`}
              render={({ field: f }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox checked={f.value} onCheckedChange={f.onChange} />
                  </FormControl>
                  <FormLabel className="font-normal text-muted-foreground">Done</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.dewormingMonths.${index}.medicine`}
              render={({ field: f }) => (
                <FormItem>
                  <Select onValueChange={f.onChange} value={f.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select medicine" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {dewormingOptions.map(d => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.dewormingMonths.${index}.date`}
              render={({ field: f }) => (
                <FormItem>
                  <FormControl>
                    <Input type="date" {...f} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => removeDwMonth(index)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>

      {/* Routine Deworming — dynamic rows */}
      <div className="space-y-3 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
        <div className="flex items-center justify-between">
          <h3 className="text-base font-semibold text-primary">Routine Deworming</h3>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => appendMonth({ done: false, date: "", medicine: "" })}
            className="flex items-center gap-1"
          >
            <Plus className="w-4 h-4" /> Add Month
          </Button>
        </div>

        {monthFields.length === 0 && (
          <p className="text-sm text-muted-foreground italic">No entries yet. Click "Add Month" to add one.</p>
        )}

        {monthFields.map((field, index) => (
          <div
            key={field.id}
            className="grid grid-cols-1 md:grid-cols-[120px_80px_1fr_1fr_40px] items-center gap-3 p-4 rounded-lg"
            style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
          >
            <span className="font-medium text-foreground">Month {(index + 1) * 3}</span>

            <FormField
              control={control}
              name={`vaccination.monthVaccinations.${index}.done`}
              render={({ field: f }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox checked={f.value} onCheckedChange={f.onChange} />
                  </FormControl>
                  <FormLabel className="font-normal text-muted-foreground">Done</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.monthVaccinations.${index}.medicine`}
              render={({ field: f }) => (
                <FormItem>
                  <Select onValueChange={f.onChange} value={f.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select medicine" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {dewormingOptions.map(d => (
                        <SelectItem key={d} value={d}>{d}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.monthVaccinations.${index}.date`}
              render={({ field: f }) => (
                <FormItem>
                  <FormControl>
                    <Input type="date" {...f} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="button"
              size="icon"
              variant="ghost"
              onClick={() => removeMonth(index)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
      {/* Preventive Med Section */}
      <div className="space-y-3 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
        <div>
          <h3 className="text-base font-semibold text-primary">Preventive Med</h3>
          <p className="text-xs text-muted-foreground mt-0.5">Given every 3 months</p>
        </div>

        {([
          { key: "pm_imizol",    label: "Imizol" },
          { key: "pm_vibramycin", label: "Vibramycin" },
          { key: "pm_ivomec",    label: "Ivomec" },
        ] as const).map(({ key, label }) => (
          <div
            key={key}
            className="grid grid-cols-1 md:grid-cols-[160px_80px_1fr] items-center gap-3 p-4 rounded-lg"
            style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
          >
            <span className="font-medium text-foreground">{label}</span>

            <FormField
              control={control}
              name={`vaccination.${key}.done`}
              render={({ field }) => (
                <FormItem className="flex flex-row items-center space-x-2 space-y-0">
                  <FormControl>
                    <Checkbox checked={field.value} onCheckedChange={field.onChange} />
                  </FormControl>
                  <FormLabel className="font-normal text-muted-foreground">Done</FormLabel>
                </FormItem>
              )}
            />

            <FormField
              control={control}
              name={`vaccination.${key}.date`}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input type="date" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
