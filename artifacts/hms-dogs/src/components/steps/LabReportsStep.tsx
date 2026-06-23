import { useFormContext } from "react-hook-form";
import { FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { DogRecord } from "@/hooks/useDogRecords";
import { isOutOfRange, abnormalInput, abnormalLabel, abnormalDesc } from "@/utils/normalRanges";

interface InputFieldDef {
  name: string;
  label: string;
  desc: string;
  min?: number;
  max?: number;
}

function range(start: number, end: number, step = 1): number[] {
  const result: number[] = [];
  for (let i = start; i <= end; i += step) result.push(i);
  return result;
}

const dropdownFields: Record<string, { values: number[]; label: string; desc: string }> = {
  dlc_eosinophils: { values: range(0, 15), label: "Eosinophils (%)", desc: "2-10" },
  dlc_monocytes:   { values: range(0, 15), label: "Monocytes (%)",   desc: "3-10" },
};

/* ── CBC ─────────────────────────────────────────────────────── */
const wbcDiffFields: InputFieldDef[] = [
  { name: "wbc",       label: "WBC (×10³/µL)",   desc: "6.0 - 17.0",   min: 6.0,  max: 17.0  },
  { name: "lym_pct",   label: "LYM% (%)",         desc: "12.0 - 33.0",  min: 12.0, max: 33.0  },
  { name: "mid_pct",   label: "MID% (%)",         desc: "2.0 - 13.0",   min: 2.0,  max: 13.0  },
  { name: "gran_pct",  label: "GRAN% (%)",        desc: "52.0 - 81.0",  min: 52.0, max: 81.0  },
  { name: "lym_abs",   label: "LYM# (×10³/µL)",  desc: "1.0 - 5.1",    min: 1.0,  max: 5.1   },
  { name: "mid_abs",   label: "MID# (×10³/µL)",  desc: "0.1 - 2.0",    min: 0.1,  max: 2.0   },
  { name: "gran_abs",  label: "GRAN# (×10³/µL)", desc: "3.6 - 11.3",   min: 3.6,  max: 11.3  },
];

const rbcFields: InputFieldDef[] = [
  { name: "rbc",    label: "RBC (×10⁶/µL)", desc: "5.60 - 8.80", min: 5.60, max: 8.80 },
  { name: "hgb",   label: "HGB (g/dL)",     desc: "13.0 - 20.5", min: 13.0, max: 20.5 },
  { name: "hct",   label: "HCT (%)",        desc: "37.3 - 61.7", min: 37.3, max: 61.7 },
  { name: "mcv",   label: "MCV (fL)",       desc: "61.6 - 73.5", min: 61.6, max: 73.5 },
  { name: "mch",   label: "MCH (pg)",       desc: "21.2 - 25.9", min: 21.2, max: 25.9 },
  { name: "mchc",  label: "MCHC (g/dL)",   desc: "32.0 - 37.9", min: 32.0, max: 37.9 },
  { name: "rdw_cv",label: "RDW-CV (%)",     desc: "11.5 - 15.9", min: 11.5, max: 15.9 },
  { name: "rdw_sd",label: "RDW-SD (fL)",    desc: "35.0 - 56.0", min: 35.0, max: 56.0 },
];

const plateletFields: InputFieldDef[] = [
  { name: "plt",   label: "PLT (×10³/µL)",   desc: "148 - 484",   min: 148,  max: 484   },
  { name: "mpv",   label: "MPV (fL)",         desc: "8.7 - 13.2",  min: 8.7,  max: 13.2  },
  { name: "pdw",   label: "PDW (%)",          desc: "9.1 - 19.4",  min: 9.1,  max: 19.4  },
  { name: "pct",   label: "PCT (%)",          desc: "0.14 - 0.40", min: 0.14, max: 0.40  },
  { name: "p_lcr", label: "P-LCR (%)",       desc: "11.0 - 45.0", min: 11.0, max: 45.0  },
  { name: "p_lcc", label: "P-LCC (×10³/µL)", desc: "11 - 135",    min: 11,   max: 135   },
];

const manualCbcFields: InputFieldDef[] = [
  { name: "hb",             label: "Hemoglobin (g/dL)",  desc: "12-18",        min: 12,   max: 18    },
  { name: "tlc",            label: "TLC (/cmm)",          desc: "6000-17000",   min: 6000, max: 17000 },
  { name: "dlc_neutrophils",label: "Neutrophils (%)",     desc: "60-77",        min: 60,   max: 77    },
  { name: "dlc_lymphocytes",label: "Lymphocytes (%)",     desc: "12-30",        min: 12,   max: 30    },
  { name: "platelets",      label: "Platelets (/cmm)",    desc: "200000-500000",min: 200000,max: 500000},
];

/* ── LFT ─────────────────────────────────────────────────────── */
const lftFields: InputFieldDef[] = [
  { name: "alt",           label: "ALT (U/L)",           desc: "10-100",     min: 10,  max: 100  },
  { name: "ast",           label: "AST (U/L)",           desc: "23-65",      min: 23,  max: 65   },
  { name: "alp",           label: "ALP (U/L)",           desc: "20-150",     min: 20,  max: 150  },
  { name: "total_protein", label: "Total Protein (g/dL)",desc: "5.4-7.1",    min: 5.4, max: 7.1  },
  { name: "albumin",       label: "Albumin (g/dL)",      desc: "2.6-3.3",    min: 2.6, max: 3.3  },
  { name: "bilirubin",     label: "Bilirubin (mg/dL)",   desc: "0.1 - 0.6",  min: 0.1, max: 0.6  },
  { name: "ggt",           label: "GGT (U/L)",           desc: "1.0 - 9.7",  min: 1.0, max: 9.7  },
];

/* ── RFT ─────────────────────────────────────────────────────── */
const rftFields: InputFieldDef[] = [
  { name: "bun",       label: "Urea / BUN (mg/dL)",  desc: "8 - 30.5",       min: 8,     max: 30.5   },
  { name: "creatinine",label: "Creatinine (mg/dL)",  desc: "0.5 - 1.6",      min: 0.5,   max: 1.6    },
  { name: "sodium",    label: "Sodium (mmol/L)",      desc: "140.3-153.9",    min: 140.3, max: 153.9  },
  { name: "potassium", label: "Potassium (mmol/L)",   desc: "3.8-5.6",        min: 3.8,   max: 5.6    },
  { name: "uric_acid", label: "Uric Acid (mg/dL)",    desc: "0-0.06",         min: 0,     max: 0.06   },
  { name: "chloride",  label: "Chloride (mmol/L)",    desc: "102.1-117.4",    min: 102.1, max: 117.4  },
];

/* ── Hormones & Lipids ───────────────────────────────────────── */
const otherFields: InputFieldDef[] = [
  { name: "tsh",          label: "TSH (mIU/L)",          desc: "0.5-4.0",  min: 0.5, max: 4.0  },
  { name: "t4",           label: "T4 (µg/dL)",            desc: "1.5-3.6",  min: 1.5, max: 3.6  },
  { name: "cholesterol",  label: "Cholesterol (mg/dL)",   desc: "< 200",    max: 200             },
  { name: "triglycerides",label: "Triglycerides (mg/dL)", desc: "< 150",    max: 150             },
];

/* ── Urine ───────────────────────────────────────────────────── */
const urineInputFields: InputFieldDef[] = [
  { name: "urine_specific_gravity", label: "Specific Gravity", desc: "1.015 – 1.045", min: 1.015, max: 1.045 },
  { name: "urine_ph",               label: "pH",               desc: "5.5 – 8.5",     min: 5.5,   max: 8.5   },
];

const progAnalyzerFields: { name: string; label: string; options: string[] }[] = [
  { name: "cpv_ab",       label: "CPV (Ab)",       options: ["Negative (0)", "Low Titre (1-2)", "Medium (3-3.5)", "High (4-6)"] },
  { name: "cprogesterone",label: "cProgesterone",  options: ["Anestrus/Pro (<1.0 ng/ml)","Pre-LH (<1.0-1.99 ng/ml)","LH Surge (<2.0-2.99 ng/ml)","Post LH/Pre Ovul (<3.0-4.99 ng/ml)","Ovulation (<5.0-12.0 ng/ml)","Post ovulation (>12.0 ng/ml)"] },
  { name: "tsh_rapid",    label: "TSH",            options: ["Normal (<0.5 ng/ml)", "High (>0.5 ng/ml)"] },
  { name: "nt_pro_bnp",   label: "NT pro BNP",     options: ["Normal (900 pmol/L)", "Gray Zone (900-1800 pmol/L)", "Abnormal (>1800 pmol/L)"] },
  { name: "cpl_20",       label: "cPL 2.0",        options: ["Normal (<200 ng/mL)", "Suspected (200-400 ng/mL)", "Pancreatitis (>400 ng/mL)"] },
  { name: "canine_t4",    label: "Canine T4",      options: ["Low (<1.0 ng/dL)", "Low Normal (<1.0-2.0 ng/dL)", "Normal (<1.0-4.0 ng/dL)", "High (>4.0 ng/dL)"] },
  { name: "cdv_ag",       label: "CDV ag",         options: ["Positive (COI \u2265 1.0)", "Negative (COI \u2264 1.0)"] },
  { name: "cav_ab",       label: "CAV ab",         options: ["Negative (0)", "Low (1-2)", "Medium (3-3.5)", "High (4-6)"] },
  { name: "ccortisol",    label: "cCortisol",      options: ["Normal (0-5.9)", "Addison disease (6 & Above)"] },
];

const rapidAgAbFields: { name: string; label: string; options: string[] }[] = [
  { name: "rapid_cdv", label: "CDV", options: ["Positive (+)", "Negative (-)"] },
  { name: "rapid_cpv", label: "CPV", options: ["Positive (+)", "Negative (-)"] },
];

const urinePhysicalFields: { name: string; label: string; options: string[]; desc?: string }[] = [
  { name: "urine_color",   label: "Color",   desc: "Normal: Yellow Amber",    options: ["Pale Yellow (Straw)", "Yellow (Amber)", "Colorless", "Red", "Black", "Greenish"] },
  { name: "urine_clarity", label: "Clarity", desc: "Normal: Clear To Cloudy", options: ["Clear", "Slightly Hazy", "Cloudy (Turbid)", "Milky", "Foamy"] },
  { name: "urine_odor",    label: "Odor",    options: ["Yes", "No"] },
  { name: "urine_volume",  label: "Volume",  options: ["Normal", "Oligourea", "Polyurea", "Anuria"] },
];

const urineChemDropdowns: { name: string; label: string; options: string[] }[] = [
  { name: "urine_protein",        label: "Protein",      options: ["Negative", "Positive"] },
  { name: "urine_glucose",        label: "Glucose",      options: ["Negative", "Positive"] },
  { name: "urine_ketones",        label: "Ketones",      options: ["Negative", "Positive"] },
  { name: "urine_blood",          label: "Blood",        options: ["Negative", "Positive"] },
  { name: "urine_bilirubin_chem", label: "Bilirubin",    options: ["Negative", "Positive"] },
  { name: "urine_urobilinogen",   label: "Urobilinogen", options: ["Negative", "Positive"] },
  { name: "urine_nitrites",       label: "Nitrites",     options: ["Negative", "Positive"] },
];

const urineMicroFields: { name: string; label: string; options: string[] }[] = [
  { name: "urine_cast",    label: "Cast",     options: ["Hyaline", "Cellular", "Epithelial", "Waxy", "Fatty"] },
  { name: "urine_crystals",label: "Crystals", options: ["Struvite", "Calcium Oxalate", "Urate", "Ammonium Biurate", "Cystine", "Calcium Phosphate", "Bilirubin Xanthine", "Normal"] },
];

const skinFields: { name: string; label: string; options: string[]; desc?: string }[] = [
  { name: "skin_infection",   label: "Skin Infection Type", options: ["Alopecia","Erythema","Crusts","Scales","Nodules","Eczema","Scabies","Pruritis","Ring Worm","Pyoderma","Fungal Infection","Parasitic","Other"] },
  { name: "skin_microscopic", label: "Microscopic Exam",    options: ["Demodex canis","Sarcoptic mange","Cheyletiella","Fleas","Lice"] },
  { name: "skin_uv",          label: "UV Light", desc: "Normal: Blue", options: ["Green — Dermatophytosis","Yellow — Pityriasis","Orange — Erythrasma","Blue-White — Vitiligo (Depigmentation)","Red — Porphyria","Dull / No Fluorescence — Trichophyton","White — Seborrhea","Fluorescent Nits — Pediculosis (Lice)"] },
];

const fecalMacroFields: { name: string; label: string; options: string[]; desc?: string }[] = [
  { name: "fecal_consistency", label: "Consistency", desc: "Normal: Moist / Firm", options: ["1 – Hard / Dry","2 – Semisolid","3 – Moist, Firm","4 – Soft / Formed","5 – Loose Watery","6 – Slurried","7 – Watery"] },
  { name: "fecal_color",       label: "Color",                                      options: ["Brown (Normal)","Red (Blood)","Black (Melena)","Yellow","Green","White"] },
  { name: "fecal_odor",        label: "Odor", desc: "Normal: Mild Earthy",          options: ["Foul / Fetid (Coccidia)","Fatty / Sour (Malabsorption)","Offensive (Malabsorption)","No"] },
  { name: "fecal_worms",       label: "Worms",                                      options: ["Yes","No"] },
];

const fecalMicroFields: { name: string; label: string; options: string[] }[] = [
  { name: "fecal_direct_smear",  label: "Direct Smear",   options: ["Negative (0 egg/slide)","Light (1–2/slide)","Moderate (2–5/HPF)","Severe (>5/HPF)"] },
  { name: "fecal_sedimentation", label: "Sedimentation",  options: ["Negative (0 eggs)","Mild (1–3 eggs/slide)","Moderate (4–10 eggs/slide)","Heavy (>10 eggs/slide)"] },
  { name: "fecal_parasites",     label: "Fecal Parasites",options: ["Toxocara canis","Ancylostoma caninum","Trichuris vulpis","Dipylidium caninum","Giardia duodenalis","Cystoisospora","Neospora caninum","Cryptosporidium canis","Echinococcus"] },
];

const otoscopyOptions = ["Normal","Greenish Discharge - Bacterial Infection","Dark Coffee Ground Discharge — Ear Mites","Redness (Erythema) — Otitis Externa","Swelling (Edema) — Otodectes cynotis","Stenosis (Narrowing) — Chronic Otitis"];
const ophthalmoscopyOptions = ["Pink Optic Disc — Normal","Pale Optic Disc — Atrophy","Swollen Optic Disc — Papilledema","Retinal Hemorrhages — Trauma / Hypertension","Retinal Detachment — Trauma / Systemic Disease","Tortuous Vessels — Hypertension","Attenuated (Thin) Vessels — Chronic Retinal Degeneration","Chorioretinal White/Yellow Lesions — Chorioretinitis","Dark Patches — Chronic Retinal Disease","Vitreal Opacity — Inflammation / Hemorrhage"];

const bloodParasiteFields: { name: string; label: string }[] = [
  { name: "blood_babesiosis",     label: "Babesiosis"      },
  { name: "blood_ehrlichiosis",   label: "Ehrlichiosis"    },
  { name: "blood_trypanosomiasis",label: "Trypanosomiasis" },
];

/* ────────────────────────────────────────────────────────────── */

export function LabReportsStep() {
  const { control, watch } = useFormContext<DogRecord>();

  const renderInputField = ({ name, label, desc, min, max }: InputFieldDef) => (
    <FormField
      key={name}
      control={control}
      name={`labReports.${name}` as Parameters<typeof control.register>[0]}
      render={({ field }) => {
        const abnormal = isOutOfRange(field.value as string, { min, max });
        return (
          <FormItem>
            <FormLabel className={abnormal ? abnormalLabel : "text-muted-foreground"}>
              {label}{abnormal && " ⚠"}
            </FormLabel>
            <FormControl>
              <Input
                type="number"
                step="any"
                {...field}
                value={field.value as string ?? ""}
                className={abnormal ? abnormalInput : ""}
              />
            </FormControl>
            <FormDescription className={abnormal ? abnormalDesc : "text-muted-foreground text-xs"}>
              Norm: {desc}{abnormal && " — Abnormal!"}
            </FormDescription>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );

  const renderSelectField = (name: string, label: string, options: string[], desc?: string) => (
    <FormField
      key={name}
      control={control}
      name={`labReports.${name}` as Parameters<typeof control.register>[0]}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-muted-foreground">{label}</FormLabel>
          <Select onValueChange={field.onChange} value={field.value as string}>
            <FormControl>
              <SelectTrigger><SelectValue placeholder={`Select ${label}`} /></SelectTrigger>
            </FormControl>
            <SelectContent className="max-h-60">
              {options.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
            </SelectContent>
          </Select>
          {desc && <FormDescription className="text-muted-foreground text-xs">{desc}</FormDescription>}
          <FormMessage />
        </FormItem>
      )}
    />
  );

  const dlcEosVal = watch("labReports.dlc_eosinophils" as Parameters<typeof control.register>[0]) as string;
  const dlcMonVal = watch("labReports.dlc_monocytes"   as Parameters<typeof control.register>[0]) as string;
  const eosAbnormal = isOutOfRange(dlcEosVal, { min: 2, max: 10 });
  const monAbnormal = isOutOfRange(dlcMonVal, { min: 3, max: 10 });

  return (
    <div className="space-y-2">
      <h2 className="text-xl font-bold text-foreground mb-6 pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>
        Lab Reports
      </h2>

      {/* CBC */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Complete Blood Count (CBC)</h3>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">WBC Differential</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {wbcDiffFields.map(f => renderInputField(f))}
        </div>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Red Blood Cells</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {rbcFields.map(f => renderInputField(f))}
        </div>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Platelets</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {plateletFields.map(f => renderInputField(f))}
        </div>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Manual / Additional</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {manualCbcFields.map(f => renderInputField(f))}

          <FormField
            control={control}
            name={"labReports.dlc_eosinophils" as Parameters<typeof control.register>[0]}
            render={({ field }) => (
              <FormItem>
                <FormLabel className={eosAbnormal ? abnormalLabel : "text-muted-foreground"}>
                  Eosinophils (%){eosAbnormal && " ⚠"}
                </FormLabel>
                <Select onValueChange={field.onChange} value={field.value as string}>
                  <FormControl>
                    <SelectTrigger className={eosAbnormal ? "border-red-500 bg-red-500/10 text-red-400" : ""}>
                      <SelectValue placeholder="Select Eosinophils" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-60">
                    {range(0, 15).map(v => <SelectItem key={v} value={String(v)}>{v}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormDescription className={eosAbnormal ? abnormalDesc : "text-muted-foreground text-xs"}>
                  Norm: 2-10{eosAbnormal && " — Abnormal!"}
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name={"labReports.dlc_monocytes" as Parameters<typeof control.register>[0]}
            render={({ field }) => (
              <FormItem>
                <FormLabel className={monAbnormal ? abnormalLabel : "text-muted-foreground"}>
                  Monocytes (%){monAbnormal && " ⚠"}
                </FormLabel>
                <Select onValueChange={field.onChange} value={field.value as string}>
                  <FormControl>
                    <SelectTrigger className={monAbnormal ? "border-red-500 bg-red-500/10 text-red-400" : ""}>
                      <SelectValue placeholder="Select Monocytes" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent className="max-h-60">
                    {range(0, 15).map(v => <SelectItem key={v} value={String(v)}>{v}</SelectItem>)}
                  </SelectContent>
                </Select>
                <FormDescription className={monAbnormal ? abnormalDesc : "text-muted-foreground text-xs"}>
                  Norm: 3-10{monAbnormal && " — Abnormal!"}
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
      </div>

      {/* LFT */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Liver Function Test (LFT)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {lftFields.map(f => renderInputField(f))}
        </div>
      </div>

      {/* RFT */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Renal Function Test (RFT)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rftFields.map(f => renderInputField(f))}
        </div>
      </div>

      {/* Hormones & Lipids */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Hormones & Lipids</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {otherFields.map(f => renderInputField(f))}
        </div>
      </div>

      {/* Progesterone Analyzer */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Progesterone Analyzer</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {progAnalyzerFields.map(({ name, label, options }) => renderSelectField(name, label, options))}
        </div>
      </div>

      {/* Rapid Ag / Ab Tests */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Rapid Ag / Ab Tests</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rapidAgAbFields.map(({ name, label, options }) => renderSelectField(name, label, options))}
        </div>
      </div>

      {/* Blood Parasite Exam */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Blood Parasite Exam</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {bloodParasiteFields.map(({ name, label }) => (
            <FormField key={name} control={control}
              name={`labReports.${name}` as Parameters<typeof control.register>[0]}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-muted-foreground">{label}</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value as string}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select result" /></SelectTrigger></FormControl>
                    <SelectContent>
                      <SelectItem value="Positive (+)">Positive (+)</SelectItem>
                      <SelectItem value="Negative (-)">Negative (-)</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
        </div>
      </div>

      {/* Urine Exam */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Urine Exam</h3>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">1. Physical Exam</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {urinePhysicalFields.map(({ name, label, options, desc }) => renderSelectField(name, label, options, desc))}
          {renderInputField({ name: "urine_specific_gravity", label: "Specific Gravity", desc: "1.015 – 1.045", min: 1.015, max: 1.045 })}
        </div>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">2. Chemical Exam</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {renderInputField({ name: "urine_ph", label: "pH", desc: "5.5 – 8.5", min: 5.5, max: 8.5 })}
          {urineChemDropdowns.map(({ name, label, options }) => renderSelectField(name, label, options))}
        </div>

        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">3. Microscopic Exam</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {urineMicroFields.map(({ name, label, options }) => renderSelectField(name, label, options))}
        </div>
      </div>

      {/* Skin Exam */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Skin Exam</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {skinFields.map(({ name, label, options, desc }) => renderSelectField(name, label, options, desc))}
        </div>
      </div>

      {/* Fecal Exam */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Fecal Exam</h3>
        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Macroscopic</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          {fecalMacroFields.map(({ name, label, options, desc }) => renderSelectField(name, label, options, desc))}
        </div>
        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wide">Microscopic</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {fecalMicroFields.map(({ name, label, options }) => renderSelectField(name, label, options))}
        </div>
      </div>

      {/* Otoscopy */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Otoscopy</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {renderSelectField("otoscopy", "Otoscopy", otoscopyOptions)}
        </div>
      </div>

      {/* Ophthalmoscopy */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-primary mb-4">Ophthalmoscopy</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {renderSelectField("ophthalmoscopy", "Ophthalmoscopy", ophthalmoscopyOptions)}
        </div>
      </div>
    </div>
  );
}
