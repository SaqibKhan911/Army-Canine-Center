import { useFormContext, useFieldArray } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";
import { MedicineSearch } from "@/components/MedicineSearch";
import { Plus, Trash2 } from "lucide-react";


export function TreatmentStep() {
  const { control, setValue } = useFormContext<DogRecord>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "treatment.medications"
  });

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>Treatment & Pharmacy</h2>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-semibold text-primary">Medications</h3>
          <Button 
            type="button" 
            variant="outline" 
            size="sm" 
            onClick={() => append({ name: "", pvmsNumber: "", customName: "", dose: "", route: "", frequency: "", duration: "", notes: "" })}
            className="border-primary/40 text-primary hover:bg-primary/10"
          >
            <Plus className="w-4 h-4 mr-2" /> Add Medication
          </Button>
        </div>

        {fields.map((field, index) => (
          <div key={field.id} className="p-4 rounded-lg relative space-y-4" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => remove(index)}
              className="absolute top-2 right-2 text-destructive hover:bg-destructive/10"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pr-8">
              <FormField
                control={control}
                name={`treatment.medications.${index}.name`}
                render={({ field: nameField }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Medicine</FormLabel>
                    <FormControl>
                      <MedicineSearch
                        value={nameField.value}
                        onChange={(name, pvmsNumber) => {
                          nameField.onChange(name);
                          setValue(`treatment.medications.${index}.pvmsNumber`, pvmsNumber);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`treatment.medications.${index}.customName`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Custom / Other Medicine</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter any new or custom medicine name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`treatment.medications.${index}.dose`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Dose</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. 500mg" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`treatment.medications.${index}.route`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Route</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select route" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Oral">Oral</SelectItem>
                        <SelectItem value="IV">IV</SelectItem>
                        <SelectItem value="IM">IM</SelectItem>
                        <SelectItem value="SC">SC</SelectItem>
                        <SelectItem value="Topical">Topical</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`treatment.medications.${index}.frequency`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Frequency</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger><SelectValue placeholder="Select frequency" /></SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="SID (1x/day)">SID (1x/day)</SelectItem>
                        <SelectItem value="BID (2x/day)">BID (2x/day)</SelectItem>
                        <SelectItem value="TID (3x/day)">TID (3x/day)</SelectItem>
                        <SelectItem value="QID (4x/day)">QID (4x/day)</SelectItem>
                        <SelectItem value="PRN (As needed)">PRN (As needed)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={control}
                name={`treatment.medications.${index}.duration`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Duration</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="e.g. 5 days" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>
        ))}
        {fields.length === 0 && (
          <div className="text-center p-6 rounded-lg text-muted-foreground" style={{ border: "1px dashed var(--divider)" }}>
            No medications prescribed. Click "Add Medication" to prescribe.
          </div>
        )}
      </div>

      <div className="mt-8 pt-6" style={{ borderTop: "1px solid var(--divider)" }}>
        <FormField
          control={control}
          name="treatment.procedures"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground text-base font-semibold block mb-2">Procedures & Interventions</FormLabel>
              <FormControl>
                <Textarea 
                  {...field} 
                  className="min-h-[150px]" 
                  placeholder="Detail any procedures performed (surgery, wound dressing, etc.)..." 
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
