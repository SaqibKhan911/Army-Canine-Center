import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";

const years = Array.from({ length: 11 }, (_, i) => String(i));
const months = Array.from({ length: 12 }, (_, i) => String(i + 1));

export function BiodataStep() {
  const { control } = useFormContext<DogRecord>();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>Biodata</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormField
          control={control}
          name="biodata.name"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Name</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g. Rex" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="biodata.dogId"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">K9 ID</FormLabel>
              <FormControl>
                <Input {...field} placeholder="e.g. K9-001" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="biodata.breed"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Breed</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select breed" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="GSD">German Shepherd</SelectItem>
                  <SelectItem value="Lab">Labrador Retriever</SelectItem>
                  <SelectItem value="BM">Belgian Malinois</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="biodata.sex"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Sex</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select sex" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Male">Male</SelectItem>
                  <SelectItem value="Female">Female</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* Age: Year + Month dropdowns */}
        <FormField
          control={control}
          name="biodata.age_years"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Age — Years</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select years" /></SelectTrigger>
                </FormControl>
                <SelectContent className="max-h-56">
                  {years.map(y => (
                    <SelectItem key={y} value={y}>{y} {y === "1" ? "Year" : "Years"}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="biodata.age_months"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Age — Months</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select months" /></SelectTrigger>
                </FormControl>
                <SelectContent className="max-h-56">
                  {months.map(m => (
                    <SelectItem key={m} value={m}>{m} {m === "1" ? "Month" : "Months"}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="biodata.location"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Det</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select location" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Golra">Golra</SelectItem>
                  <SelectItem value="Gharial">Gharial</SelectItem>
                  <SelectItem value="Jhika Gali">Jhika Gali</SelectItem>
                  <SelectItem value="Westridge 1">Westridge 1</SelectItem>
                  <SelectItem value="Westridge 2">Westridge 2</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="biodata.training"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Specialty / Training</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select training" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="AESD">AESD</SelectItem>
                  <SelectItem value="Mine">Mine</SelectItem>
                  <SelectItem value="ARD">ARD</SelectItem>
                  <SelectItem value="USAR">USAR</SelectItem>
                  <SelectItem value="War Dog">War Dog</SelectItem>
                  <SelectItem value="Guard">Guard</SelectItem>
                  <SelectItem value="Tracker">Tracker</SelectItem>
                  <SelectItem value="Narcotics">Narcotics</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={control}
          name="biodata.weight"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">Weight (kg)</FormLabel>
              <FormControl>
                <Input type="number" step="0.1" {...field} placeholder="e.g. 32.5" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={control}
          name="biodata.cat"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-muted-foreground">CAT</FormLabel>
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger><SelectValue placeholder="Select CAT" /></SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="Breeding">Breeding</SelectItem>
                  <SelectItem value="Rearing">Rearing</SelectItem>
                  <SelectItem value="U / Training">U / Training</SelectItem>
                  <SelectItem value="Trained">Trained</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
      </div>
    </div>
  );
}
