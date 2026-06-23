import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";

const categories = [
  {
    label: "1. General / Systemic",
    color: "text-amber-500",
    fields: [
      { name: "fever", label: "Fever" },
      { name: "hypothermia", label: "Hypothermia" },
      { name: "lethargy", label: "Lethargy" },
      { name: "weakness", label: "Weakness" },
      { name: "weight_loss", label: "Weight Loss" },
      { name: "weight_gain", label: "Weight Gain" },
      { name: "dehydration", label: "Dehydration" },
      { name: "poor_body_condition", label: "Poor Body Condition" },
      { name: "exercise_intolerance", label: "Exercise Intolerance" },
      { name: "anorexia", label: "Anorexia" },
      { name: "inappetence", label: "Inappetence" },
      { name: "debility", label: "Debility" },
    ],
  },
  {
    label: "2. Integumentary (Skin, Coat, Nails)",
    color: "text-lime-500",
    fields: [
      { name: "pruritus", label: "Pruritus (Itching)" },
      { name: "alopecia", label: "Alopecia (Hair Loss)" },
      { name: "erythema", label: "Erythema (Redness)" },
      { name: "scaling", label: "Scaling" },
      { name: "crusting", label: "Crusting" },
      { name: "ulceration", label: "Ulceration" },
      { name: "hyperpigmentation", label: "Hyperpigmentation" },
      { name: "nodules_masses", label: "Nodules or Masses" },
      { name: "poor_coat_quality", label: "Poor Coat Quality" },
      { name: "excessive_hair_loss", label: "Excessive Hair Loss" },
    ],
  },
  {
    label: "3. Musculoskeletal",
    color: "text-orange-500",
    fields: [
      { name: "lameness", label: "Lameness" },
      { name: "stiffness", label: "Stiffness" },
      { name: "swelling_joints", label: "Swelling of Joints" },
      { name: "pain_on_movement", label: "Pain on Movement" },
      { name: "muscle_atrophy", label: "Muscle Atrophy" },
      { name: "muscle_tremors", label: "Muscle Tremors" },
      { name: "reluctance_to_move", label: "Reluctance to Move" },
      { name: "abnormal_gait", label: "Abnormal Gait" },
      { name: "fractures", label: "Fractures" },
      { name: "joint_instability", label: "Joint Instability" },
      { name: "luxation", label: "Luxation" },
    ],
  },
  {
    label: "4. Nervous System",
    color: "text-violet-500",
    fields: [
      { name: "seizures", label: "Seizures" },
      { name: "ataxia", label: "Ataxia" },
      { name: "paresis", label: "Paresis" },
      { name: "paralysis", label: "Paralysis" },
      { name: "tremors", label: "Tremors" },
      { name: "head_tilt", label: "Head Tilt" },
      { name: "head_sciezers", label: "Head Seizures" },
      { name: "nystagmus", label: "Nystagmus" },
      { name: "circling", label: "Circling" },
      { name: "behavioral_changes", label: "Behavioral Changes" },
      { name: "loss_of_consciousness", label: "Loss of Consciousness" },
      { name: "hyperesthesia", label: "Hyperesthesia" },
    ],
  },
  {
    label: "5. Cardiovascular System",
    color: "text-rose-500",
    fields: [
      { name: "cv_exercise_intolerance", label: "Exercise Intolerance" },
      { name: "cv_cyanosis", label: "Cyanosis" },
      { name: "weak_pulses", label: "Weak Pulses" },
      { name: "tachycardia", label: "Tachycardia" },
      { name: "bradycardia", label: "Bradycardia" },
      { name: "heart_murmur", label: "Heart Murmur" },
      { name: "ascites", label: "Ascites" },
    ],
  },
  {
    label: "6. Respiratory System",
    color: "text-sky-500",
    fields: [
      { name: "coughing", label: "Coughing" },
      { name: "sneezing", label: "Sneezing" },
      { name: "dyspnea", label: "Dyspnea" },
      { name: "tachypnea", label: "Tachypnea" },
      { name: "nasal_discharge", label: "Nasal Discharge" },
      { name: "open_mouth_breathing", label: "Open-Mouth Breathing" },
      { name: "wheezing", label: "Wheezing" },
      { name: "resp_cyanosis", label: "Cyanosis" },
      { name: "resp_exercise_intolerance", label: "Exercise Intolerance" },
      { name: "pneumonia", label: "Pneumonia" },
    ],
  },
  {
    label: "7. Gastrointestinal System",
    color: "text-yellow-500",
    fields: [
      { name: "vomiting", label: "Vomiting" },
      { name: "diarrhea", label: "Diarrhea" },
      { name: "constipation", label: "Constipation" },
      { name: "tenesmus", label: "Tenesmus" },
      { name: "flatulence", label: "Flatulence" },
      { name: "abdominal_pain", label: "Abdominal Pain" },
      { name: "abdominal_distension", label: "Abdominal Distension" },
      { name: "dysphagia", label: "Dysphagia" },
      { name: "melena", label: "Melena" },
    ],
  },
  {
    label: "8. Urinary System",
    color: "text-cyan-500",
    fields: [
      { name: "polyuria", label: "Polyuria" },
      { name: "oliguria", label: "Oliguria" },
      { name: "anuria", label: "Anuria" },
      { name: "dysuria", label: "Dysuria" },
      { name: "hematuria", label: "Hematuria" },
      { name: "urinary_incontinence", label: "Urinary Incontinence" },
      { name: "foul_smelling_urine", label: "Foul-Smelling Urine" },
    ],
  },
  {
    label: "9. Reproductive System",
    color: "text-pink-500",
    fields: [
      { name: "infertility", label: "Infertility" },
      { name: "abnormal_estrous_cycle", label: "Abnormal Estrous Cycle" },
      { name: "vaginal_discharge", label: "Vaginal Discharge" },
      { name: "dystokia", label: "Dystokia" },
      { name: "testicular_enlargement", label: "Testicular Enlargement" },
      { name: "testicular_atrophy", label: "Testicular Atrophy" },
      { name: "penile_discharge", label: "Penile Discharge" },
      { name: "abortion", label: "Abortion" },
      { name: "poor_libido", label: "Poor Libido" },
      { name: "tvt", label: "TVT" },
    ],
  },
  {
    label: "10. Endocrine System",
    color: "text-teal-500",
    fields: [
      { name: "endo_polyuria", label: "Polyuria" },
      { name: "polydipsia", label: "Polydipsia" },
      { name: "polyphagia", label: "Polyphagia" },
      { name: "weight_changes", label: "Weight Changes" },
      { name: "endo_alopecia", label: "Alopecia" },
      { name: "heat_intolerance", label: "Heat Intolerance" },
      { name: "cold_intolerance", label: "Cold Intolerance" },
      { name: "hyperactivity", label: "Hyperactivity" },
      { name: "endo_lethargy", label: "Lethargy" },
      { name: "pot_bellied_appearance", label: "Pot-Bellied Appearance" },
    ],
  },
  {
    label: "11. Hematopoietic / Lymphatic System",
    color: "text-red-400",
    fields: [
      { name: "pale_mucous_membranes", label: "Pale Mucous Membranes" },
      { name: "petechiae", label: "Petechiae" },
      { name: "ecchymosis", label: "Ecchymosis" },
      { name: "lymphadenopathy", label: "Lymphadenopathy" },
    ],
  },
  {
    label: "12. Eyes (Ophthalmic)",
    color: "text-blue-400",
    fields: [
      { name: "eye_redness", label: "Redness" },
      { name: "ocular_discharge", label: "Ocular Discharge" },
      { name: "blindness", label: "Blindness" },
      { name: "squinting", label: "Squinting" },
      { name: "cloudiness", label: "Cloudiness" },
      { name: "excessive_tearing", label: "Excessive Tearing" },
      { name: "protrusion_of_eyeball", label: "Protrusion of Eyeball" },
    ],
  },
  {
    label: "13. Ears (Otologic)",
    color: "text-indigo-400",
    fields: [
      { name: "head_shaking", label: "Head Shaking" },
      { name: "ear_scratching", label: "Ear Scratching" },
      { name: "ear_discharge", label: "Ear Discharge" },
      { name: "foul_odour", label: "Foul Odour" },
    ],
  },
  {
    label: "14. Oral / Dental",
    color: "text-emerald-500",
    fields: [
      { name: "halitosis", label: "Halitosis" },
      { name: "drooling", label: "Drooling" },
      { name: "difficulty_chewing", label: "Difficulty in Chewing" },
      { name: "oral_bleeding", label: "Oral Bleeding" },
      { name: "gingival_redness", label: "Gingival Redness" },
      { name: "tooth_loss", label: "Tooth Loss" },
    ],
  },
] as const;

export function ClinicalSignsStep() {
  const { control } = useFormContext<DogRecord>();

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>Clinical Signs</h2>

      <FormField
        control={control}
        name="clinicalSigns.feeding"
        render={({ field }) => (
          <FormItem className="w-full md:w-1/2">
            <FormLabel className="text-muted-foreground">Feeding</FormLabel>
            <Select onValueChange={field.onChange} value={field.value}>
              <FormControl>
                <SelectTrigger><SelectValue placeholder="Select feeding status" /></SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="Normal">Normal</SelectItem>
                <SelectItem value="Low">Low</SelectItem>
                <SelectItem value="Off">Off</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />

      <div className="space-y-4">
        {categories.map((cat) => (
          <div
            key={cat.label}
            className="rounded-lg p-4"
            style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
          >
            <h3 className={`text-sm font-semibold mb-3 ${cat.color}`}>{cat.label}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {cat.fields.map((f) => (
                <FormField
                  key={f.name}
                  control={control}
                  name={`clinicalSigns.${f.name}`}
                  render={({ field }) => (
                    <FormItem className="flex flex-row items-start space-x-2 space-y-0 min-w-0">
                      <FormControl>
                        <Checkbox
                          checked={field.value as boolean}
                          onCheckedChange={field.onChange}
                          className="mt-0.5 shrink-0"
                        />
                      </FormControl>
                      <FormLabel className="font-normal text-muted-foreground leading-tight break-words min-w-0">{f.label}</FormLabel>
                    </FormItem>
                  )}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      <FormField
        control={control}
        name="clinicalSigns.notes"
        render={({ field }) => (
          <FormItem>
            <FormLabel className="text-muted-foreground">Additional Notes</FormLabel>
            <FormControl>
              <Textarea
                {...field}
                className="min-h-[100px]"
                placeholder="Enter any other clinical signs observed..."
              />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
