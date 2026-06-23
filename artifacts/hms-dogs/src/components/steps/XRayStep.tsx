import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";

export function XRayStep() {
  const { control } = useFormContext<DogRecord>();

  const statusOptions = [
    { label: "Normal", value: "Normal" },
    { label: "Fracture", value: "Fracture" },
    { label: "Trauma", value: "Trauma" },
    { label: "Not Examined", value: "Not Examined" },
  ];

  const orthoOptions = [
    { label: "Normal", value: "Normal" },
    { label: "Fracture", value: "Fracture" },
    { label: "Trauma", value: "Trauma" },
    { label: "Spondylosis", value: "Spondylosis" },
    { label: "Arthritis", value: "Arthritis" },
    { label: "Not Examined", value: "Not Examined" },
  ];

  const hindlimbsOptions = [
    ...orthoOptions,
    { label: "Hip Dysplasia", value: "Hip Dysplasia" },
    { label: "Forelimbs", value: "Forelimbs" },
    { label: "Elbow Dysplasia", value: "Elbow Dysplasia" },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>X-Ray Findings</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FormField
          control={control}
          name="xray.skull"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Skull</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {statusOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="xray.neck"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Neck</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {orthoOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="xray.vertebrae"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Vertebrae</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {orthoOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="xray.forelimbs"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Forelimbs</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {orthoOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="xray.hindlimbs"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Hindlimbs</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select status" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  {hindlimbsOptions.map(opt => <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>

      <FormField
        control={control}
        name="xray.notes"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-muted-foreground">X-Ray Notes</FormLabel>
            <FormControl>
              <Textarea {...field} className="min-h-[100px]" placeholder="Detailed radiographic findings..." />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
