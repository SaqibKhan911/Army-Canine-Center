import { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "wouter";
import { useDogRecords, VisitRecord } from "@/hooks/useDogRecords";
import { usePrint } from "@/hooks/usePrint";
import { GlassCard } from "@/components/GlassCard";
import { PrintReport } from "@/components/PrintReport";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/dogUtils";
import { motion } from "framer-motion";
import { isOutOfRange } from "@/utils/normalRanges";
import { 
  Printer, 
  Edit, 
  Trash2, 
  Activity, 
  Syringe, 
  Microscope, 
  Waves, 
  Bone, 
  Pill, 
  FileText,
  ChevronLeft,
  CalendarDays,
  HeartPulse,
  Stethoscope,
  Pill as PillIcon,
  TrendingUp,
  ClipboardList,
  PlusCircle,
  History,
  ChevronDown,
  ChevronUp,
  ArrowUp,
  ArrowDown,
  Minus,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ArrowRight,
  GitCompare
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function DogProfile() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const { getDog, deleteDog } = useDogRecords();
  const { handlePrint } = usePrint();
  const [selectedVisit, setSelectedVisit] = useState<number | null>(null);
  const [visitHistoryOpen, setVisitHistoryOpen] = useState(false);
  
  const dog = getDog(id || "");

  useEffect(() => {
    if (!dog && id) {
      setLocation("/dogs");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dog, id]);

  if (!dog) return null;

  const handleDelete = () => {
    if (confirm("Are you sure you want to permanently delete this record?")) {
      deleteDog(dog.id);
      setLocation("/dogs");
    }
  };

  const renderLabValue = (
    label: string,
    value: string,
    normalRange: string,
    min?: number,
    max?: number
  ) => {
    const abnormal = isOutOfRange(value, { min, max });
    return (
      <div
        className={`flex justify-between items-center py-2 last:border-0 rounded px-1 -mx-1 transition-colors ${abnormal ? "bg-red-500/8" : ""}`}
        style={{ borderBottom: "1px solid var(--divider)" }}
      >
        <span className={`text-sm ${abnormal ? "text-red-400 font-semibold" : "text-muted-foreground"}`}>
          {label}{abnormal && " ⚠"}
        </span>
        <div className="text-right">
          <span className={`font-bold ${abnormal ? "text-red-400" : "text-foreground"}`}>
            {value || "-"}
          </span>
          <span className={`text-xs ml-2 block ${abnormal ? "text-red-400/70" : "text-muted-foreground"}`}>
            ({normalRange}){abnormal && " Abnormal"}
          </span>
        </div>
      </div>
    );
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="p-4 md:p-8 max-w-5xl mx-auto space-y-6 no-print"
      >
        <div className="flex items-center gap-4 mb-2">
          <Link href="/dogs">
            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground rounded-full" data-testid="button-back-to-roster">
              <ChevronLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-3 flex-wrap">
              {dog.biodata.name || "Unnamed"} 
              <span className="text-lg font-mono text-primary px-3 py-1 bg-primary/10 rounded border border-primary/20">
                {dog.biodata.dogId || "No ID"}
              </span>
            </h1>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between gap-4 p-4 rounded-xl" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
          <div className="flex flex-wrap gap-6 text-sm">
            {[
              { label: "Breed", value: dog.biodata.breed },
              { label: "Sex", value: dog.biodata.sex },
              { label: "Age", value: [dog.biodata.age_years ? `${dog.biodata.age_years}Y` : "", dog.biodata.age_months ? `${dog.biodata.age_months}M` : ""].filter(Boolean).join(" ") || "" },
              { label: "Location", value: dog.biodata.location },
              { label: "Training", value: dog.biodata.training },
              { label: "Weight", value: dog.biodata.weight ? `${dog.biodata.weight} kg` : "" },
            ].map(f => (
              <div key={f.label}>
                <p className="text-muted-foreground text-xs mb-1 uppercase font-medium tracking-wide">{f.label}</p>
                <p className="text-foreground font-semibold">{f.value || "-"}</p>
              </div>
            ))}
          </div>
          
          <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
            <Button onClick={handlePrint} variant="outline" className="border-border text-muted-foreground hover:text-foreground" data-testid="button-print-pdf">
              <Printer className="w-4 h-4 mr-2" /> Print PDF
            </Button>
            <Link href={`/dogs/${dog.id}/edit`}>
              <Button variant="outline" className="border-primary/40 text-primary hover:bg-primary/10" data-testid="button-edit-record">
                <Edit className="w-4 h-4 mr-2" /> Edit
              </Button>
            </Link>
            <Link href={`/dogs/${dog.id}/newvisit`}>
              <Button variant="outline" className="border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10" data-testid="button-add-visit">
                <PlusCircle className="w-4 h-4 mr-2" /> New Visit
              </Button>
            </Link>
            <Button onClick={handleDelete} variant="outline" className="border-destructive/40 text-destructive hover:bg-destructive/10" data-testid="button-delete-record">
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Medical Case History Timeline */}
        {(() => {
          const clinicalLabels: Record<string, string> = {
            fever: "Fever", hypothermia: "Hypothermia", lethargy: "Lethargy", weakness: "Weakness",
            weight_loss: "Weight Loss", weight_gain: "Weight Gain", dehydration: "Dehydration",
            poor_body_condition: "Poor Body Condition", exercise_intolerance: "Exercise Intolerance",
            anorexia: "Anorexia", inappetence: "Inappetence",
            pruritus: "Pruritus", alopecia: "Alopecia", erythema: "Erythema", scaling: "Scaling",
            crusting: "Crusting", ulceration: "Ulceration", hyperpigmentation: "Hyperpigmentation",
            nodules_masses: "Nodules/Masses", poor_coat_quality: "Poor Coat Quality", excessive_hair_loss: "Excessive Hair Loss",
            lameness: "Lameness", stiffness: "Stiffness", swelling_joints: "Swelling of Joints",
            pain_on_movement: "Pain on Movement", muscle_atrophy: "Muscle Atrophy", muscle_tremors: "Muscle Tremors",
            reluctance_to_move: "Reluctance to Move", abnormal_gait: "Abnormal Gait", fractures: "Fractures",
            joint_instability: "Joint Instability",
            seizures: "Seizures", ataxia: "Ataxia", paresis: "Paresis", paralysis: "Paralysis",
            tremors: "Tremors", head_tilt: "Head Tilt", head_sciezers: "Head Seizures", nystagmus: "Nystagmus",
            circling: "Circling", behavioral_changes: "Behavioral Changes", loss_of_consciousness: "Loss of Consciousness",
            hyperesthesia: "Hyperesthesia",
            cv_exercise_intolerance: "CV Exercise Intolerance", cv_cyanosis: "CV Cyanosis", weak_pulses: "Weak Pulses",
            tachycardia: "Tachycardia", bradycardia: "Bradycardia", heart_murmur: "Heart Murmur", ascites: "Ascites",
            coughing: "Coughing", sneezing: "Sneezing", dyspnea: "Dyspnea", tachypnea: "Tachypnea",
            nasal_discharge: "Nasal Discharge", open_mouth_breathing: "Open-Mouth Breathing", wheezing: "Wheezing",
            resp_cyanosis: "Resp Cyanosis", resp_exercise_intolerance: "Resp Exercise Intolerance", pneumonia: "Pneumonia",
            vomiting: "Vomiting", diarrhea: "Diarrhea", constipation: "Constipation", tenesmus: "Tenesmus",
            flatulence: "Flatulence", abdominal_pain: "Abdominal Pain", abdominal_distension: "Abdominal Distension",
            dysphagia: "Dysphagia", melena: "Melena",
            polyuria: "Polyuria", oliguria: "Oliguria", anuria: "Anuria", dysuria: "Dysuria",
            hematuria: "Hematuria", urinary_incontinence: "Urinary Incontinence", foul_smelling_urine: "Foul-Smelling Urine",
            infertility: "Infertility", abnormal_estrous_cycle: "Abnormal Estrous Cycle", vaginal_discharge: "Vaginal Discharge",
            dystokia: "Dystokia", testicular_enlargement: "Testicular Enlargement", testicular_atrophy: "Testicular Atrophy",
            penile_discharge: "Penile Discharge", abortion: "Abortion", poor_libido: "Poor Libido",
            endo_polyuria: "Polyuria (Endo)", polydipsia: "Polydipsia", polyphagia: "Polyphagia",
            weight_changes: "Weight Changes", endo_alopecia: "Alopecia (Endo)", heat_intolerance: "Heat Intolerance",
            cold_intolerance: "Cold Intolerance", hyperactivity: "Hyperactivity", endo_lethargy: "Lethargy (Endo)",
            pot_bellied_appearance: "Pot-Bellied Appearance",
            pale_mucous_membranes: "Pale Mucous Membranes", petechiae: "Petechiae", ecchymosis: "Ecchymosis",
            lymphadenopathy: "Lymphadenopathy",
            eye_redness: "Eye Redness", ocular_discharge: "Ocular Discharge", blindness: "Blindness",
            squinting: "Squinting", cloudiness: "Cloudiness", excessive_tearing: "Excessive Tearing",
            protrusion_of_eyeball: "Protrusion of Eyeball",
            head_shaking: "Head Shaking", ear_scratching: "Ear Scratching", ear_discharge: "Ear Discharge",
            foul_odour: "Foul Odour",
            halitosis: "Halitosis", drooling: "Drooling", difficulty_chewing: "Difficulty Chewing",
            oral_bleeding: "Oral Bleeding", gingival_redness: "Gingival Redness", tooth_loss: "Tooth Loss",
          };

          const sickSigns = Object.entries(dog.clinicalSigns)
            .filter(([k, v]) => k !== "feeding" && k !== "notes" && v === true)
            .map(([k]) => clinicalLabels[k] || k);

          const anySick = sickSigns.length > 0;

          const medNames = dog.treatment.medications.map(m => m.customName || m.name).filter(Boolean);

          const steps = [
            {
              icon: <CalendarDays className="w-4 h-4" />,
              color: "text-blue-400",
              dot: "bg-blue-400",
              title: "Entry Recorded",
              content: (
                <div className="space-y-1">
                  <p className="text-sm font-semibold text-foreground">
                    {new Date(dog.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(dog.createdAt).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}
                    {dog.summary.treatingVet && <> &bull; Vet: <span className="font-medium text-foreground">{dog.summary.treatingVet}</span></>}
                  </p>
                  {dog.history.notes && (
                    <p className="text-xs text-muted-foreground italic mt-1 p-2 rounded" style={{ background: "var(--surface-subtle)" }}>
                      {dog.history.notes}
                    </p>
                  )}
                </div>
              ),
            },
            {
              icon: <HeartPulse className="w-4 h-4" />,
              color: anySick ? "text-rose-400" : "text-emerald-400",
              dot: anySick ? "bg-rose-400" : "bg-emerald-400",
              title: "Condition on Arrival",
              content: (
                <div className="space-y-2">
                  <span className={`inline-flex items-center gap-1.5 text-sm font-bold px-3 py-1 rounded-full ${anySick ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"}`}>
                    {anySick ? "⚠ Unwell" : "✓ Healthy"}
                  </span>
                  {anySick && sickSigns.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {sickSigns.map(s => (
                        <span key={s} className="text-xs px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">{s}</span>
                      ))}
                    </div>
                  )}
                  {dog.clinicalSigns.feeding && (
                    <p className="text-xs text-muted-foreground">Feeding: <span className="font-medium text-foreground">{dog.clinicalSigns.feeding}</span></p>
                  )}
                </div>
              ),
            },
            {
              icon: <Stethoscope className="w-4 h-4" />,
              color: "text-amber-400",
              dot: "bg-amber-400",
              title: "Diagnosis",
              content: (
                <div className="space-y-1">
                  {dog.summary.diagnosis ? (
                    <p className="text-sm font-semibold text-foreground">{dog.summary.diagnosis}</p>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">Not recorded</p>
                  )}
                  {dog.clinicalSigns.notes && (
                    <p className="text-xs text-muted-foreground">{dog.clinicalSigns.notes}</p>
                  )}
                </div>
              ),
            },
            {
              icon: <PillIcon className="w-4 h-4" />,
              color: "text-purple-400",
              dot: "bg-purple-400",
              title: "Treatment Given",
              content: (
                <div className="space-y-1">
                  {medNames.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5">
                      {medNames.map((m, i) => (
                        <span key={i} className="text-xs px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20 font-medium">{m}</span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">No medications recorded</p>
                  )}
                  {dog.treatment.procedures && (
                    <p className="text-xs text-muted-foreground mt-1">{dog.treatment.procedures}</p>
                  )}
                </div>
              ),
            },
            {
              icon: <TrendingUp className="w-4 h-4" />,
              color: dog.summary.prognosis === "Good" ? "text-emerald-400" : dog.summary.prognosis === "Poor" ? "text-rose-400" : "text-blue-400",
              dot: dog.summary.prognosis === "Good" ? "bg-emerald-400" : dog.summary.prognosis === "Poor" ? "bg-rose-400" : "bg-blue-400",
              title: "Outcome / Recovery",
              content: (
                <div className="space-y-1">
                  {dog.summary.prognosis ? (
                    <span className={`inline-flex text-sm font-bold px-3 py-1 rounded-full ${
                      dog.summary.prognosis === "Good" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                      dog.summary.prognosis === "Poor" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" :
                      "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                    }`}>
                      Prognosis: {dog.summary.prognosis}
                    </span>
                  ) : (
                    <p className="text-sm text-muted-foreground italic">Outcome not recorded</p>
                  )}
                  {dog.summary.remarks && (
                    <p className="text-xs text-muted-foreground mt-1 italic p-2 rounded" style={{ background: "var(--surface-subtle)" }}>{dog.summary.remarks}</p>
                  )}
                  {dog.summary.followUpDate && (
                    <p className="text-xs text-muted-foreground">Follow-up: <span className="font-medium text-foreground">{formatDate(dog.summary.followUpDate)}</span></p>
                  )}
                </div>
              ),
            },
          ];

          return (
            <GlassCard className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-6 pb-2 flex items-center gap-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                <ClipboardList className="w-5 h-5 text-primary" /> Medical Case History
              </h2>
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-[15px] top-2 bottom-2 w-px" style={{ background: "var(--divider)" }} />
                <div className="space-y-6">
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex gap-4 relative">
                      {/* Dot */}
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${step.color} border-2`} style={{ background: "var(--surface-card)", borderColor: "currentColor" }}>
                        {step.icon}
                      </div>
                      <div className="flex-1 pb-1">
                        <p className={`text-xs font-bold uppercase tracking-widest mb-1.5 ${step.color}`}>{step.title}</p>
                        {step.content}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Narrative Summary */}
              {(() => {
                const parts: string[] = [];
                const name = dog.biodata.name || "This K9";
                const entryDate = new Date(dog.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

                // Entry
                parts.push(`${name} was brought in on ${entryDate}${dog.summary.treatingVet ? ` and examined by ${dog.summary.treatingVet}` : ""}.`);

                // Condition on arrival
                if (anySick && sickSigns.length > 0) {
                  parts.push(`On arrival, the dog was unwell and presented with the following signs: ${sickSigns.join(", ")}.`);
                } else {
                  parts.push(`On arrival, the dog appeared to be in good health with no significant clinical signs noted.`);
                }

                // History
                if (dog.history.notes) {
                  parts.push(`Brief history: ${dog.history.notes}`);
                }

                // Vitals note
                const vitals = [
                  dog.vitalSigns.temp && `Temperature ${dog.vitalSigns.temp}°F`,
                  dog.vitalSigns.pulse && `Pulse ${dog.vitalSigns.pulse} bpm`,
                  dog.vitalSigns.resp && `Respiration ${dog.vitalSigns.resp}/min`,
                  dog.vitalSigns.crt && `CRT ${dog.vitalSigns.crt}s`,
                ].filter(Boolean);
                if (vitals.length > 0) {
                  parts.push(`Vital signs recorded: ${vitals.join(", ")}.`);
                }

                // Diagnosis
                if (dog.summary.diagnosis) {
                  parts.push(`The case was diagnosed as: ${dog.summary.diagnosis}.`);
                }

                // Treatment
                if (medNames.length > 0) {
                  parts.push(`Treatment was initiated with ${medNames.join(", ")}.`);
                }
                if (dog.treatment.procedures) {
                  parts.push(dog.treatment.procedures);
                }

                // Outcome
                if (dog.summary.prognosis) {
                  parts.push(`Prognosis was assessed as ${dog.summary.prognosis}.`);
                }
                if (dog.summary.remarks) {
                  parts.push(dog.summary.remarks);
                }
                if (dog.summary.followUpDate) {
                  parts.push(`Follow-up scheduled for ${new Date(dog.summary.followUpDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.`);
                }

                return (
                  <div className="mt-6 pt-5" style={{ borderTop: "1px solid var(--divider)" }}>
                    <p className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Case Description</p>
                    <div className="text-sm text-muted-foreground leading-relaxed space-y-2 p-4 rounded-lg" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                      {parts.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </GlassCard>
          );
        })()}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <GlassCard className="p-6">
              <h2 className="text-xl font-bold text-foreground mb-4 pb-2 flex items-center" style={{ borderBottom: "1px solid var(--divider)" }}>
                <Activity className="w-5 h-5 mr-2 text-primary" /> Current Status & Vitals
              </h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                {[
                  { label: "Temp",  value: dog.vitalSigns.temp,  unit: "°F",   min: 101,  max: 102.5 },
                  { label: "Pulse", value: dog.vitalSigns.pulse, unit: "bpm",  min: 60,   max: 120   },
                  { label: "Resp",  value: dog.vitalSigns.resp,  unit: "/min", min: 15,   max: 30    },
                  { label: "CRT",   value: dog.vitalSigns.crt,   unit: "s",    min: undefined, max: 2 },
                ].map(v => {
                  const bad = isOutOfRange(v.value, { min: v.min, max: v.max });
                  return (
                    <div key={v.label}
                      className={`p-3 rounded-lg text-center transition-colors ${bad ? "border-red-500/60 bg-red-500/10" : ""}`}
                      style={bad ? { border: "1px solid rgba(239,68,68,0.5)" } : { background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}
                    >
                      <p className={`text-xs uppercase mb-1 font-medium tracking-wider ${bad ? "text-red-400" : "text-muted-foreground"}`}>
                        {v.label}{bad && " ⚠"}
                      </p>
                      <p className={`text-lg font-bold ${bad ? "text-red-400" : "text-foreground"}`}>
                        {v.value || "-"} <span className="text-xs">{v.value ? v.unit : ""}</span>
                      </p>
                    </div>
                  );
                })}
              </div>

              <div>
                <h3 className="text-sm font-bold text-muted-foreground uppercase mb-2 tracking-wide">Clinical Signs</h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-2 py-1 rounded text-xs font-medium border" style={{ background: "var(--surface-subtle)", borderColor: "var(--divider)" }}>
                    Feeding: <span className="text-foreground">{dog.clinicalSigns.feeding || "Unknown"}</span>
                  </span>
                  {Object.entries(dog.clinicalSigns)
                    .filter(([k, v]) => k !== "feeding" && k !== "notes" && v === true)
                    .map(([k]) => (
                      <span key={k} className="px-2 py-1 bg-rose-500/10 text-rose-500 rounded text-xs border border-rose-500/20">
                        {k.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase())}
                      </span>
                    ))}
                </div>
                {dog.clinicalSigns.notes && (
                  <p className="text-sm text-muted-foreground p-3 rounded-lg italic" style={{ background: "var(--surface-subtle)" }}>{dog.clinicalSigns.notes}</p>
                )}
              </div>

              {dog.history.notes && (
                <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
                  <h3 className="text-sm font-bold text-muted-foreground uppercase mb-2 tracking-wide">Brief History</h3>
                  <p className="text-sm text-muted-foreground p-3 rounded-lg whitespace-pre-wrap" style={{ background: "var(--surface-subtle)" }}>{dog.history.notes}</p>
                </div>
              )}
            </GlassCard>

            <Accordion type="multiple" className="w-full space-y-4">
              <AccordionItem value="lab" className="border-0 overflow-hidden glass-card px-1">
                <AccordionTrigger className="hover:no-underline px-4 text-foreground hover:text-primary transition-colors">
                  <div className="flex items-center font-semibold"><Microscope className="w-5 h-5 mr-3 text-cyan-500" /> Lab Reports</div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="space-y-8">

                    {/* CBC — WBC Differential (machine) */}
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase mb-3 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>CBC — WBC Differential</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                        {renderLabValue("WBC (×10³/µL)",   dog.labReports.wbc,      "6.0-17.0",   6.0,  17.0  )}
                        {renderLabValue("LYM% (%)",         dog.labReports.lym_pct,  "12.0-33.0",  12.0, 33.0  )}
                        {renderLabValue("MID% (%)",         dog.labReports.mid_pct,  "2.0-13.0",   2.0,  13.0  )}
                        {renderLabValue("GRAN% (%)",        dog.labReports.gran_pct, "52.0-81.0",  52.0, 81.0  )}
                        {renderLabValue("LYM# (×10³/µL)",  dog.labReports.lym_abs,  "1.0-5.1",    1.0,  5.1   )}
                        {renderLabValue("MID# (×10³/µL)",  dog.labReports.mid_abs,  "0.1-2.0",    0.1,  2.0   )}
                        {renderLabValue("GRAN# (×10³/µL)", dog.labReports.gran_abs, "3.6-11.3",   3.6,  11.3  )}
                      </div>
                    </div>

                    {/* CBC — RBC (machine) */}
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase mb-3 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>CBC — Red Blood Cells</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                        {renderLabValue("RBC (×10⁶/µL)",  dog.labReports.rbc,    "5.60-8.80",  5.60, 8.80  )}
                        {renderLabValue("HGB (g/dL)",      dog.labReports.hgb,    "13.0-20.5",  13.0, 20.5  )}
                        {renderLabValue("HCT (%)",         dog.labReports.hct,    "37.3-61.7",  37.3, 61.7  )}
                        {renderLabValue("MCV (fL)",        dog.labReports.mcv,    "61.6-73.5",  61.6, 73.5  )}
                        {renderLabValue("MCH (pg)",        dog.labReports.mch,    "21.2-25.9",  21.2, 25.9  )}
                        {renderLabValue("MCHC (g/dL)",     dog.labReports.mchc,   "32.0-37.9",  32.0, 37.9  )}
                        {renderLabValue("RDW-CV (%)",      dog.labReports.rdw_cv, "11.5-15.9",  11.5, 15.9  )}
                        {renderLabValue("RDW-SD (fL)",     dog.labReports.rdw_sd, "35.0-56.0",  35.0, 56.0  )}
                      </div>
                    </div>

                    {/* CBC — Platelets (machine) */}
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase mb-3 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>CBC — Platelets</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                        {renderLabValue("PLT (×10³/µL)",   dog.labReports.plt,   "148-484",      148,  484   )}
                        {renderLabValue("MPV (fL)",         dog.labReports.mpv,   "8.7-13.2",     8.7,  13.2  )}
                        {renderLabValue("PDW (%)",          dog.labReports.pdw,   "9.1-19.4",     9.1,  19.4  )}
                        {renderLabValue("PCT (%)",          dog.labReports.pct,   "0.14-0.40",    0.14, 0.40  )}
                        {renderLabValue("P-LCR (%)",        dog.labReports.p_lcr, "11.0-45.0",    11.0, 45.0  )}
                        {renderLabValue("P-LCC (×10³/µL)", dog.labReports.p_lcc, "11-135",       11,   135   )}
                      </div>
                    </div>

                    {/* CBC — Manual / Additional */}
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase mb-3 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>CBC — Manual / Additional</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                        {renderLabValue("Hemoglobin (Hb)",  dog.labReports.hb,              "12-18 g/dL",       12,     18     )}
                        {renderLabValue("TLC (/cmm)",        dog.labReports.tlc,             "6000-17000",       6000,   17000  )}
                        {renderLabValue("Neutrophils (%)",   dog.labReports.dlc_neutrophils, "60-77%",           60,     77     )}
                        {renderLabValue("Lymphocytes (%)",   dog.labReports.dlc_lymphocytes, "12-30%",           12,     30     )}
                        {renderLabValue("Eosinophils (%)",   dog.labReports.dlc_eosinophils, "2-10%",            2,      10     )}
                        {renderLabValue("Monocytes (%)",     dog.labReports.dlc_monocytes,   "3-10%",            3,      10     )}
                        {renderLabValue("Platelets (/cmm)",  dog.labReports.platelets,       "200k-500k",        200000, 500000 )}
                      </div>
                    </div>

                    {/* LFT & RFT */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-xs font-bold text-primary uppercase mb-3 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>LFT & RFT</h4>
                      {renderLabValue("ALT",           dog.labReports.alt,           "10-100 U/L",         10,    100    )}
                      {renderLabValue("AST",           dog.labReports.ast,           "23-65 U/L",          23,    65     )}
                      {renderLabValue("ALP",           dog.labReports.alp,           "20-150 U/L",         20,    150    )}
                      {renderLabValue("Serum Urea",    dog.labReports.bun,           "8-30.5 mg/dL",       8,     30.5   )}
                      {renderLabValue("Creatinine",    dog.labReports.creatinine,    "0.5-1.6 mg/dL",      0.5,   1.6    )}
                      {renderLabValue("Sodium",        dog.labReports.sodium,        "140.3-153.9 mmol/L", 140.3, 153.9  )}
                      {renderLabValue("Potassium",     dog.labReports.potassium,     "3.8-5.6 mmol/L",     3.8,   5.6    )}
                      {renderLabValue("Uric Acid",     dog.labReports.uric_acid,     "0-0.06 mg/dL",       0,     0.06   )}
                      {renderLabValue("Chloride",      dog.labReports.chloride,      "102.1-117.4 mmol/L", 102.1, 117.4  )}
                      {renderLabValue("TSH",           dog.labReports.tsh,           "0.5-4.0 mIU/L",      0.5,   4.0    )}
                      {renderLabValue("T4",            dog.labReports.t4,            "1.5-3.6 µg/dL",      1.5,   3.6    )}
                      {renderLabValue("Cholesterol",   dog.labReports.cholesterol,   "<200 mg/dL",         undefined, 200 )}
                    </div>
                    {[
                      { label: "CPV (Ab)", val: dog.labReports.cpv_ab },
                      { label: "cProgesterone", val: dog.labReports.cprogesterone },
                      { label: "TSH (Rapid)", val: dog.labReports.tsh_rapid },
                      { label: "NT pro BNP", val: dog.labReports.nt_pro_bnp },
                      { label: "cPL 2.0", val: dog.labReports.cpl_20 },
                      { label: "Canine T4", val: dog.labReports.canine_t4 },
                      { label: "CDV ag", val: dog.labReports.cdv_ag },
                      { label: "CAV ab", val: dog.labReports.cav_ab },
                      { label: "cCortisol", val: dog.labReports.ccortisol },
                    ].some(f => f.val) && (
                      <div className="mt-4">
                        <h4 className="text-xs font-bold text-primary uppercase mb-3 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>Progesterone Analyzer</h4>
                        {[
                          { label: "CPV (Ab)", val: dog.labReports.cpv_ab },
                          { label: "cProgesterone", val: dog.labReports.cprogesterone },
                          { label: "TSH (Rapid)", val: dog.labReports.tsh_rapid },
                          { label: "NT pro BNP", val: dog.labReports.nt_pro_bnp },
                          { label: "cPL 2.0", val: dog.labReports.cpl_20 },
                          { label: "Canine T4", val: dog.labReports.canine_t4 },
                          { label: "CDV ag", val: dog.labReports.cdv_ag },
                          { label: "CAV ab", val: dog.labReports.cav_ab },
                          { label: "cCortisol", val: dog.labReports.ccortisol },
                        ].filter(f => f.val).map(f => (
                          <div key={f.label} className="flex items-center justify-between text-sm py-1.5" style={{ borderBottom: "1px solid var(--divider)" }}>
                            <span className="text-muted-foreground">{f.label}</span>
                            <span className="font-medium text-foreground">{f.val}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  </div>{/* end space-y-8 */}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="imaging" className="border-0 overflow-hidden glass-card px-1">
                <AccordionTrigger className="hover:no-underline px-4 text-foreground hover:text-primary transition-colors">
                  <div className="flex items-center font-semibold"><Waves className="w-5 h-5 mr-3 text-blue-500" /> Imaging (USG & X-Ray)</div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-primary uppercase mb-2 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>Ultrasound</h4>
                      {[
                        { label: "Reproductive", value: dog.ultrasound.reproductive },
                        { label: "Liver", value: dog.ultrasound.liver },
                        { label: "Kidney", value: dog.ultrasound.kidney },
                        { label: "Spleen", value: dog.ultrasound.spleen },
                      ].map(f => (
                        <div key={f.label} className="text-sm flex justify-between">
                          <span className="text-muted-foreground">{f.label}:</span>
                          <span className="text-foreground font-medium">{f.value || "-"}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-primary uppercase mb-2 pb-1" style={{ borderBottom: "1px solid var(--divider)" }}>X-Ray</h4>
                      {[
                        { label: "Skull", value: dog.xray.skull },
                        { label: "Neck", value: dog.xray.neck },
                        { label: "Vertebrae", value: dog.xray.vertebrae },
                        { label: "Forelimbs", value: dog.xray.forelimbs },
                        { label: "Hindlimbs", value: dog.xray.hindlimbs },
                      ].map(f => (
                        <div key={f.label} className="text-sm flex justify-between">
                          <span className="text-muted-foreground">{f.label}:</span>
                          <span className="text-foreground font-medium">{f.value || "-"}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  {dog.ultrasound.reproductive_notes && (
                    <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
                      <p className="text-xs font-bold text-primary uppercase mb-2">Reproductive Details</p>
                      <p className="text-sm text-muted-foreground">{dog.ultrasound.reproductive_notes}</p>
                    </div>
                  )}
                  {(dog.ultrasound.notes || dog.xray.notes) && (
                    <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
                      <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Notes</p>
                      <p className="text-sm text-muted-foreground">{dog.ultrasound.notes || dog.xray.notes}</p>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="treatment" className="border-0 overflow-hidden glass-card px-1">
                <AccordionTrigger className="hover:no-underline px-4 text-foreground hover:text-primary transition-colors">
                  <div className="flex items-center font-semibold"><Pill className="w-5 h-5 mr-3 text-emerald-500" /> Treatment & Medications</div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  {dog.treatment.medications.length > 0 ? (
                    <div className="space-y-3">
                      {dog.treatment.medications.map((med, i) => (
                        <div key={i} className="p-3 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                          <div>
                            <p className="font-bold text-emerald-600 dark:text-emerald-400">
                              {med.customName || med.name}{" "}
                              {med.customName && med.name && <span className="text-xs font-normal text-muted-foreground border border-border px-1 rounded ml-2">{med.name}</span>}
                              {!med.customName && med.pvmsNumber && <span className="text-xs font-normal text-muted-foreground border border-border px-1 rounded ml-2">{med.pvmsNumber}</span>}
                            </p>
                            <p className="text-sm text-muted-foreground">{med.dose} · {med.route}</p>
                          </div>
                          <div className="text-left sm:text-right">
                            <p className="text-sm text-foreground font-medium">{med.frequency}</p>
                            <p className="text-xs text-muted-foreground">Duration: {med.duration}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm italic">No medications recorded.</p>
                  )}
                  {dog.treatment.procedures && (
                    <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--divider)" }}>
                      <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Procedures</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-wrap p-3 rounded-lg" style={{ background: "var(--surface-subtle)" }}>{dog.treatment.procedures}</p>
                    </div>
                  )}
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="vaccination" className="border-0 overflow-hidden glass-card px-1">
                <AccordionTrigger className="hover:no-underline px-4 text-foreground hover:text-primary transition-colors">
                  <div className="flex items-center font-semibold"><Syringe className="w-5 h-5 mr-3 text-purple-500" /> Vaccination & Deworming</div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="space-y-2">
                    {[
                      { label: "Week 6", data: dog.vaccination.wk6 },
                      { label: "Week 9", data: dog.vaccination.wk9 },
                      { label: "Week 12", data: dog.vaccination.wk12 },
                      { label: "Week 15", data: dog.vaccination.wk15 },
                    ].map(v => (
                      <div key={v.label} className="flex items-center justify-between text-sm py-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                        <div>
                          <span className="text-foreground font-medium">{v.label}</span>
                          {v.data.vaccine && <span className="text-xs text-primary ml-2 border border-primary/20 bg-primary/10 px-1.5 rounded">{v.data.vaccine}</span>}
                        </div>
                        {v.data.done ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">Done {v.data.date ? `(${formatDate(v.data.date)})` : ""}</span>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </div>
                    ))}
                    {(dog.vaccination.annuals ?? []).map((a, i) => (
                      <div key={i} className="flex items-center justify-between text-sm py-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                        <div>
                          <span className="text-foreground font-medium">Annual Year {i + 1}</span>
                          {a.vaccine && <span className="text-xs text-primary ml-2 border border-primary/20 bg-primary/10 px-1.5 rounded">{a.vaccine}</span>}
                        </div>
                        {a.done ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">Done {a.date ? `(${formatDate(a.date)})` : ""}</span>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </div>
                    ))}
                    {[
                      { label: "Deworming Wk 3", data: dog.vaccination.dw3 },
                      { label: "Deworming Wk 6", data: dog.vaccination.dw6 },
                      { label: "Deworming Wk 9", data: dog.vaccination.dw9 },
                      { label: "Deworming Wk 12", data: dog.vaccination.dw12 },
                    ].map(d => d.data && (
                      <div key={d.label} className="flex items-center justify-between text-sm py-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                        <div>
                          <span className="text-foreground font-medium">{d.label}</span>
                          {d.data.medicine && <span className="text-xs text-purple-500 ml-2 border border-purple-500/20 bg-purple-500/10 px-1.5 rounded">{d.data.medicine}</span>}
                        </div>
                        {d.data.done ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">Done {d.data.date ? `(${formatDate(d.data.date)})` : ""}</span>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </div>
                    ))}
                    {(dog.vaccination.dewormingMonths ?? []).map((m, i) => (
                      <div key={i} className="flex items-center justify-between text-sm py-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                        <div>
                          <span className="text-foreground font-medium">Deworming Month {(i + 1) * 3}</span>
                          {m.medicine && <span className="text-xs text-purple-500 ml-2 border border-purple-500/20 bg-purple-500/10 px-1.5 rounded">{m.medicine}</span>}
                        </div>
                        {m.done ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">Done {m.date ? `(${formatDate(m.date)})` : ""}</span>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </div>
                    ))}
                    {(dog.vaccination.monthVaccinations ?? []).map((m, i) => (
                      <div key={i} className="flex items-center justify-between text-sm py-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                        <div>
                          <span className="text-foreground font-medium">Month Vaccination {i + 1}</span>
                          {m.medicine && <span className="text-xs text-purple-500 ml-2 border border-purple-500/20 bg-purple-500/10 px-1.5 rounded">{m.medicine}</span>}
                        </div>
                        {m.done ? (
                          <span className="text-emerald-600 dark:text-emerald-400 font-medium">Done {m.date ? `(${formatDate(m.date)})` : ""}</span>
                        ) : (
                          <span className="text-muted-foreground">Pending</span>
                        )}
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="xray-detail" className="border-0 overflow-hidden glass-card px-1">
                <AccordionTrigger className="hover:no-underline px-4 text-foreground hover:text-primary transition-colors">
                  <div className="flex items-center font-semibold"><Bone className="w-5 h-5 mr-3 text-amber-500" /> Full X-Ray Details</div>
                </AccordionTrigger>
                <AccordionContent className="px-4 pb-4">
                  <div className="space-y-2">
                    {[
                      { label: "Skull", value: dog.xray.skull },
                      { label: "Neck", value: dog.xray.neck },
                      { label: "Vertebrae", value: dog.xray.vertebrae },
                      { label: "Forelimbs", value: dog.xray.forelimbs },
                      { label: "Hindlimbs", value: dog.xray.hindlimbs },
                    ].map(f => (
                      <div key={f.label} className="flex justify-between text-sm py-2" style={{ borderBottom: "1px solid var(--divider)" }}>
                        <span className="text-muted-foreground">{f.label}</span>
                        <span className={`font-medium ${
                          f.value === "Normal" ? "text-emerald-600 dark:text-emerald-400" :
                          f.value === "Fracture" || f.value === "Trauma" ? "text-rose-500" :
                          "text-foreground"
                        }`}>{f.value || "Not Examined"}</span>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>

          <div className="space-y-6">
            <GlassCard className="p-6 border-primary/20">
              <h2 className="text-xl font-bold text-foreground mb-4 pb-2 flex items-center" style={{ borderBottom: "1px solid var(--divider)" }}>
                <FileText className="w-5 h-5 mr-2 text-primary" /> Final Summary
              </h2>
              
              <div className="space-y-4">
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-1 tracking-wide">Diagnosis</p>
                  <p className="text-lg text-foreground font-semibold">{dog.summary.diagnosis || "Pending"}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase mb-1 tracking-wide">Prognosis</p>
                    <p className={`font-semibold ${
                      dog.summary.prognosis === 'Good' ? 'text-emerald-600 dark:text-emerald-400' :
                      dog.summary.prognosis === 'Fair' ? 'text-primary' :
                      dog.summary.prognosis === 'Guarded' ? 'text-amber-600 dark:text-amber-400' :
                      dog.summary.prognosis === 'Poor' ? 'text-rose-500' : 'text-muted-foreground'
                    }`}>{dog.summary.prognosis || "-"}</p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase mb-1 tracking-wide">Follow-up</p>
                    <p className="text-foreground font-medium">{dog.summary.followUpDate ? formatDate(dog.summary.followUpDate) : "None"}</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase mb-1 tracking-wide">Treating Vet</p>
                  <p className="text-foreground font-medium">{dog.summary.treatingVet || "Unassigned"}</p>
                </div>

                {dog.summary.remarks && (
                  <div>
                    <p className="text-xs font-bold text-muted-foreground uppercase mb-1 tracking-wide">Remarks</p>
                    <p className="text-sm text-muted-foreground italic">{dog.summary.remarks}</p>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${dog.summary.completed ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  <span className="text-sm text-muted-foreground">{dog.summary.completed ? "Record complete" : "Record in progress"}</span>
                </div>
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Record Info</p>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Created</span>
                  <span className="text-foreground font-medium">{formatDate(dog.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Updated</span>
                  <span className="text-foreground font-medium">{formatDate(dog.updatedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Record ID</span>
                  <span className="text-muted-foreground font-mono text-xs">{dog.id.slice(0, 8)}...</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
        {/* Visit History Reports */}
        {(dog.visits ?? []).length > 0 && (
          <GlassCard className="p-6">
            <div className="flex items-center justify-between mb-4 pb-3" style={{ borderBottom: "1px solid var(--divider)" }}>
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <History className="w-5 h-5 text-primary" /> Visit History Reports
                <span className="ml-2 text-sm font-normal px-2 py-0.5 rounded-full border text-primary bg-primary/10 border-primary/20">
                  {(dog.visits ?? []).length} visit{(dog.visits ?? []).length !== 1 ? "s" : ""}
                </span>
              </h2>
              <Link href={`/dogs/${dog.id}/newvisit`}>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground border-0">
                  <PlusCircle className="w-4 h-4 mr-1.5" /> Add Visit
                </Button>
              </Link>
            </div>

            {/* Visit Tabs */}
            <div className="flex gap-2 flex-wrap mb-6">
              {(dog.visits ?? []).map((v, idx) => (
                <button
                  key={v.id}
                  onClick={() => setSelectedVisit(selectedVisit === idx ? null : idx)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                    selectedVisit === idx
                      ? "bg-primary text-primary-foreground border-primary shadow-md"
                      : "text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
                  }`}
                  style={selectedVisit !== idx ? { background: "var(--surface-subtle)" } : {}}
                >
                  <span className="flex items-center gap-1.5">
                    Day {v.visitNumber}
                    <span className="text-xs font-normal opacity-75">
                      {new Date(v.visitDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}
                    </span>
                  </span>
                </button>
              ))}
            </div>

            {/* Selected Visit Detail with Comparison */}
            {selectedVisit !== null && (dog.visits ?? [])[selectedVisit] && (() => {
              const visits = dog.visits ?? [];
              const curr: VisitRecord = visits[selectedVisit];
              const prev: VisitRecord | null = selectedVisit > 0 ? visits[selectedVisit - 1] : null;
              const isFirstVisit = selectedVisit === 0;

              const signLabel = (k: string) => k.replace(/_/g, " ").replace(/\b\w/g, c => c.toUpperCase());

              const currSignSet = new Set(
                Object.entries(curr.clinicalSigns ?? {})
                  .filter(([k, v]) => k !== "feeding" && k !== "notes" && v === true)
                  .map(([k]) => k)
              );
              const prevSignSet = prev
                ? new Set(Object.entries(prev.clinicalSigns ?? {}).filter(([k, v]) => k !== "feeding" && k !== "notes" && v === true).map(([k]) => k))
                : null;

              const resolvedSigns = prevSignSet ? [...prevSignSet].filter(s => !currSignSet.has(s)) : [];
              const newSigns      = prevSignSet ? [...currSignSet].filter(s => !prevSignSet.has(s)) : [...currSignSet];
              const persistSigns  = prevSignSet ? [...currSignSet].filter(s => prevSignSet.has(s))  : [];

              const vitalFields: { key: keyof VisitRecord["vitalSigns"]; label: string; unit: string; lowerBetter?: boolean }[] = [
                { key: "temp",  label: "Temp",  unit: "°F"   },
                { key: "pulse", label: "Pulse", unit: "bpm"  },
                { key: "resp",  label: "Resp",  unit: "/min" },
                { key: "crt",   label: "CRT",   unit: "s", lowerBetter: true },
              ];

              const labFields: { key: keyof VisitRecord["labReports"]; label: string }[] = [
                { key: "hgb",          label: "HGB"          },
                { key: "wbc",          label: "WBC"          },
                { key: "plt",          label: "PLT"          },
                { key: "alt",          label: "ALT"          },
                { key: "ast",          label: "AST"          },
                { key: "creatinine",   label: "Creatinine"   },
                { key: "bun",          label: "BUN"          },
                { key: "t4",           label: "T4"           },
                { key: "cprogesterone",label: "Progesterone" },
                { key: "hb",           label: "Hemoglobin"   },
                { key: "tlc",          label: "TLC"          },
              ];

              const vitalTrend = (curr: string, prev: string | undefined, lowerBetter = false) => {
                const c = parseFloat(curr), p = parseFloat(prev ?? "");
                if (isNaN(c) || isNaN(p) || c === p) return null;
                const improved = lowerBetter ? c < p : c > p;
                const worsened = lowerBetter ? c > p : c < p;
                if (improved) return "up";
                if (worsened) return "down";
                return null;
              };

              const currMeds = curr.treatment?.medications ?? [];
              const prevMeds = prev ? (prev.treatment?.medications ?? []) : [];
              const medKey = (m: { name: string; customName: string }) => m.customName || m.name;
              const prevMedNames = new Set(prevMeds.map(medKey));
              const currMedNames = new Set(currMeds.map(medKey));
              const newMeds      = currMeds.filter(m => !prevMedNames.has(medKey(m)));
              const droppedMeds  = prevMeds.filter(m => !currMedNames.has(medKey(m)));
              const continuedMeds= currMeds.filter(m => prevMedNames.has(medKey(m)));

              return (
                <motion.div
                  key={selectedVisit}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {/* Header bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-primary flex-shrink-0" />
                      <span className="text-sm font-bold text-foreground">
                        Visit {curr.visitNumber} — {new Date(curr.visitDate).toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                      </span>
                      {curr.summary?.treatingVet && (
                        <span className="text-xs text-muted-foreground">· Vet: {curr.summary.treatingVet}</span>
                      )}
                    </div>
                    {prev && (
                      <span className="text-xs px-2 py-1 rounded-full flex items-center gap-1 font-medium" style={{ background: "var(--glass-bg)", border: "1px solid var(--divider)", color: "var(--text-primary)" }}>
                        <GitCompare className="w-3 h-3" /> vs Visit {prev.visitNumber} ({new Date(prev.visitDate).toLocaleDateString("en-GB", { day: "numeric", month: "short" })})
                      </span>
                    )}
                  </div>

                  {/* Diagnosis change */}
                  {(curr.summary?.diagnosis || prev?.summary?.diagnosis) && (
                    <div className="p-4 rounded-xl" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                      <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                        <Stethoscope className="w-3.5 h-3.5" /> Diagnosis
                      </h4>
                      {prev && prev.summary?.diagnosis !== curr.summary?.diagnosis ? (
                        <div className="flex items-start gap-2 flex-wrap">
                          <span className="text-sm text-muted-foreground line-through">{prev.summary?.diagnosis || "None"}</span>
                          <ArrowRight className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm font-semibold text-foreground">{curr.summary?.diagnosis || "None"}</span>
                        </div>
                      ) : (
                        <p className="text-sm font-semibold text-foreground">{curr.summary?.diagnosis || "Not recorded"}</p>
                      )}
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {curr.summary?.prognosis && (
                          <span className={`inline-flex text-xs font-bold px-2 py-0.5 rounded-full ${
                            curr.summary.prognosis === "Good" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" :
                            curr.summary.prognosis === "Poor" ? "bg-rose-500/10 text-rose-400 border border-rose-500/20" :
                            "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                          }`}>
                            Prognosis: {curr.summary.prognosis}
                          </span>
                        )}
                        {prev?.summary?.prognosis && prev.summary.prognosis !== curr.summary?.prognosis && (
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            (was: <span className="font-medium">{prev.summary.prognosis}</span>)
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Vital Signs comparison */}
                  <div className="p-4 rounded-xl" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                    <h4 className="text-xs font-bold text-primary uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <HeartPulse className="w-3.5 h-3.5" /> Vital Signs {prev && <span className="font-normal text-muted-foreground normal-case ml-1">— vs previous visit</span>}
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {vitalFields.map(f => {
                        const currVal = curr.vitalSigns?.[f.key] ?? "";
                        const prevVal = prev?.vitalSigns?.[f.key] ?? "";
                        const trend = prev ? vitalTrend(currVal, prevVal, f.lowerBetter) : null;
                        return (
                          <div key={f.key} className="rounded-lg p-3 text-center" style={{ background: "var(--glass-bg)", border: "1px solid var(--divider)" }}>
                            <p className="text-xs text-muted-foreground uppercase mb-1">{f.label}</p>
                            <p className="text-base font-bold text-foreground">{currVal || "—"} <span className="text-xs font-normal">{currVal ? f.unit : ""}</span></p>
                            {prev && prevVal && prevVal !== currVal && (
                              <p className="text-xs text-muted-foreground mt-1">was {prevVal}</p>
                            )}
                            {trend === "up" && <ArrowUp className="w-3.5 h-3.5 mx-auto mt-1 text-emerald-400" />}
                            {trend === "down" && <ArrowDown className="w-3.5 h-3.5 mx-auto mt-1 text-rose-400" />}
                            {trend === null && prev && prevVal && <Minus className="w-3.5 h-3.5 mx-auto mt-1 text-muted-foreground opacity-50" />}
                          </div>
                        );
                      })}
                    </div>
                    {(curr.clinicalSigns?.feeding || prev?.clinicalSigns?.feeding) && (
                      <div className="mt-3 flex items-center gap-2 text-sm">
                        <span className="text-muted-foreground">Feeding:</span>
                        {prev && prev.clinicalSigns?.feeding !== curr.clinicalSigns?.feeding ? (
                          <span className="flex items-center gap-1.5">
                            <span className="text-muted-foreground line-through">{prev.clinicalSigns?.feeding || "—"}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-primary" />
                            <span className="font-semibold text-foreground">{curr.clinicalSigns?.feeding || "—"}</span>
                          </span>
                        ) : (
                          <span className="font-semibold text-foreground">{curr.clinicalSigns?.feeding || "—"}</span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Clinical Signs diff */}
                  {(resolvedSigns.length > 0 || newSigns.length > 0 || persistSigns.length > 0) && (
                    <div className="p-4 rounded-xl space-y-3" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                      <h4 className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center gap-1.5">
                        <Activity className="w-3.5 h-3.5" /> Clinical Signs {prev && <span className="font-normal text-muted-foreground normal-case ml-1">— comparison</span>}
                      </h4>

                      {resolvedSigns.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mb-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Resolved ({resolvedSigns.length})
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {resolvedSigns.map(s => (
                              <span key={s} className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 line-through">{signLabel(s)}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {newSigns.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-amber-400 flex items-center gap-1 mb-1.5">
                            <AlertCircle className="w-3.5 h-3.5" /> {isFirstVisit ? "Present" : `New this visit (${newSigns.length})`}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {newSigns.map(s => (
                              <span key={s} className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">{signLabel(s)}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {persistSigns.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-rose-400 flex items-center gap-1 mb-1.5">
                            <XCircle className="w-3.5 h-3.5" /> Still present ({persistSigns.length})
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {persistSigns.map(s => (
                              <span key={s} className="text-xs px-2 py-0.5 rounded bg-rose-500/10 text-rose-400 border border-rose-500/20">{signLabel(s)}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {!isFirstVisit && resolvedSigns.length === 0 && newSigns.length === 0 && persistSigns.length === 0 && (
                        <p className="text-sm text-emerald-400 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> No clinical signs recorded this visit</p>
                      )}
                    </div>
                  )}

                  {/* Treatment comparison */}
                  {(currMeds.length > 0 || droppedMeds.length > 0) && (
                    <div className="p-4 rounded-xl space-y-3" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                      <h4 className="text-xs font-bold text-purple-400 uppercase tracking-wider flex items-center gap-1.5">
                        <PillIcon className="w-3.5 h-3.5" /> Treatment {prev && <span className="font-normal text-muted-foreground normal-case ml-1">— changes</span>}
                      </h4>

                      {newMeds.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-emerald-400 mb-1.5">+ Added</p>
                          <div className="flex flex-wrap gap-1.5">
                            {newMeds.map((m, i) => (
                              <span key={i} className="text-xs px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">{medKey(m)} {m.dose && `· ${m.dose}`}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {droppedMeds.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground mb-1.5">− Stopped</p>
                          <div className="flex flex-wrap gap-1.5">
                            {droppedMeds.map((m, i) => (
                              <span key={i} className="text-xs px-2 py-0.5 rounded line-through" style={{ background: "var(--glass-bg)", border: "1px solid var(--divider)", color: "var(--text-muted)" }}>{medKey(m)}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {continuedMeds.length > 0 && (
                        <div>
                          <p className="text-xs font-semibold text-blue-400 mb-1.5">↻ Continued</p>
                          <div className="flex flex-wrap gap-1.5">
                            {continuedMeds.map((m, i) => (
                              <span key={i} className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">{medKey(m)}</span>
                            ))}
                          </div>
                        </div>
                      )}

                      {isFirstVisit && currMeds.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {currMeds.map((m, i) => (
                            <span key={i} className="text-xs px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 border border-purple-500/20">{medKey(m)} {m.dose && `· ${m.dose}`}</span>
                          ))}
                        </div>
                      )}

                      {curr.treatment?.procedures && (
                        <p className="text-xs text-muted-foreground italic">{curr.treatment.procedures}</p>
                      )}
                    </div>
                  )}

                  {/* Lab comparison */}
                  {(() => {
                    const labRows = labFields.filter(f => curr.labReports?.[f.key] || prev?.labReports?.[f.key]);
                    if (labRows.length === 0) return null;
                    return (
                      <div className="p-4 rounded-xl" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                        <button className="w-full flex items-center justify-between text-left" onClick={() => setVisitHistoryOpen(o => !o)}>
                          <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Microscope className="w-3.5 h-3.5" /> Lab Highlights {prev && <span className="font-normal text-muted-foreground normal-case ml-1">— comparison</span>}
                          </h4>
                          {visitHistoryOpen ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
                        </button>
                        {visitHistoryOpen && (
                          <div className="mt-3 space-y-0.5">
                            <div className="grid grid-cols-4 gap-2 text-xs font-bold text-muted-foreground uppercase tracking-wide pb-1.5 mb-1" style={{ borderBottom: "1px solid var(--divider)" }}>
                              <span>Test</span>
                              {prev && <span className="text-center">Visit {prev.visitNumber}</span>}
                              <span className={prev ? "text-center" : ""}>Visit {curr.visitNumber}</span>
                              {prev && <span className="text-center">Change</span>}
                            </div>
                            {labRows.map(f => {
                              const c = curr.labReports?.[f.key] ?? "";
                              const p = prev?.labReports?.[f.key] ?? "";
                              const cNum = parseFloat(c), pNum = parseFloat(p);
                              const hasNums = !isNaN(cNum) && !isNaN(pNum) && prev;
                              const delta = hasNums ? cNum - pNum : null;
                              const pct = hasNums && pNum !== 0 ? ((cNum - pNum) / pNum * 100) : null;
                              return (
                                <div key={f.key} className="grid gap-2 py-1.5 items-center text-sm" style={{ gridTemplateColumns: prev ? "1fr 1fr 1fr 1fr" : "1fr 1fr", borderBottom: "1px solid var(--divider)" }}>
                                  <span className="text-muted-foreground font-medium">{f.label}</span>
                                  {prev && <span className="text-center text-muted-foreground">{p || "—"}</span>}
                                  <span className={`font-bold text-center ${!prev ? "" : ""} text-foreground`}>{c || "—"}</span>
                                  {prev && (
                                    <span className={`text-xs font-semibold flex items-center justify-center gap-0.5 ${
                                      delta === null ? "text-muted-foreground" :
                                      delta > 0 ? "text-emerald-400" : delta < 0 ? "text-rose-400" : "text-muted-foreground"
                                    }`}>
                                      {delta === null ? "—" : delta === 0 ? (
                                        <><Minus className="w-3 h-3" /> NC</>
                                      ) : delta > 0 ? (
                                        <><ArrowUp className="w-3 h-3" />{pct !== null ? `${Math.abs(pct).toFixed(1)}%` : `+${delta.toFixed(1)}`}</>
                                      ) : (
                                        <><ArrowDown className="w-3 h-3" />{pct !== null ? `${Math.abs(pct).toFixed(1)}%` : delta.toFixed(1)}</>
                                      )}
                                    </span>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Follow-up / Remarks */}
                  {(curr.summary?.followUpDate || curr.summary?.remarks) && (
                    <div className="p-3 rounded-xl flex flex-wrap gap-4 text-sm" style={{ background: "var(--surface-subtle)", border: "1px solid var(--divider)" }}>
                      {curr.summary?.followUpDate && (
                        <p className="text-muted-foreground">Follow-up: <span className="font-semibold text-foreground">{formatDate(curr.summary.followUpDate)}</span></p>
                      )}
                      {curr.summary?.remarks && (
                        <p className="text-muted-foreground italic">{curr.summary.remarks}</p>
                      )}
                    </div>
                  )}
                </motion.div>
              );
            })()}

            {selectedVisit === null && (
              <p className="text-sm text-muted-foreground text-center py-6 italic">
                Select a visit day above to view its report. Day 2 and later will show a comparison with the previous visit.
              </p>
            )}
          </GlassCard>
        )}

        {(dog.visits ?? []).length === 0 && (
          <GlassCard className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <History className="w-5 h-5 text-muted-foreground" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Visit History</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    No separate visits recorded yet. Click <span className="font-medium text-primary">New Visit</span> to start tracking daily changes.
                  </p>
                </div>
              </div>
              <Link href={`/dogs/${dog.id}/newvisit`}>
                <Button size="sm" variant="outline" className="border-emerald-500/40 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10 flex-shrink-0">
                  <PlusCircle className="w-4 h-4 mr-1.5" /> New Visit
                </Button>
              </Link>
            </div>
          </GlassCard>
        )}
      </motion.div>
      
      <PrintReport dog={dog} />
    </>
  );
}
