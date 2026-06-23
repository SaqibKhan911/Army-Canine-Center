import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";

export function SummaryStep() {
  const { control } = useFormContext<DogRecord>();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>Final Summary & Diagnosis</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="summary.diagnosis"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-muted-foreground">Diagnosis</FormLabel>
              <FormControl>
                <Input {...field} className="text-lg py-6" placeholder="Primary diagnosis" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="summary.prognosis"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Prognosis</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select prognosis" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Good">Good</SelectItem>
                  <SelectItem value="Fair">Fair</SelectItem>
                  <SelectItem value="Guarded">Guarded</SelectItem>
                  <SelectItem value="Poor">Poor</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="summary.followUpDate"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Follow-up Date</FormLabel>
              <FormControl>
                <Input type="date" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="summary.treatingVet"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-muted-foreground">Treating Veterinarian</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Dr. Name / ID" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="summary.remarks"
          render={({ field }) => (
            <FormItem className="md:col-span-2">
              <FormLabel className="text-muted-foreground">Final Remarks</FormLabel>
              <FormControl>
                <Textarea 
                  {...field} 
                  className="min-h-[120px]" 
                  placeholder="Any concluding notes, restrictions on duty, diet recommendations..." 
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
