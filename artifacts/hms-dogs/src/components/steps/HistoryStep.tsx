import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { DogRecord } from "@/hooks/useDogRecords";

export function HistoryStep() {
  const { control } = useFormContext<DogRecord>();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>Brief History</h2>
      
      <FormField
        control={control}
        name="history.notes"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-muted-foreground">History Notes</FormLabel>
            <FormControl>
              <Textarea 
                {...field} 
                className="min-h-[200px]" 
                placeholder="Enter brief medical history..." 
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
