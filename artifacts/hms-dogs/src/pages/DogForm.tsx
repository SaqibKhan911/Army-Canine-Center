import { useState, useEffect } from "react";
import { useLocation, useParams } from "wouter";
import { useForm, FormProvider } from "react-hook-form";
import { useDogRecords, createEmptyDogRecord, DogRecord, extractVisitData } from "@/hooks/useDogRecords";
import { Button } from "@/components/ui/button";
import { StepIndicator } from "@/components/StepIndicator";
import { GlassCard } from "@/components/GlassCard";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Save, ShieldAlert, PlusCircle } from "lucide-react";
import { cn } from "@/lib/utils";

import { BiodataStep } from "@/components/steps/BiodataStep";
import { HistoryStep } from "@/components/steps/HistoryStep";
import { VaccinationStep } from "@/components/steps/VaccinationStep";
import { VitalSignsStep } from "@/components/steps/VitalSignsStep";
import { ClinicalSignsStep } from "@/components/steps/ClinicalSignsStep";
import { LabReportsStep } from "@/components/steps/LabReportsStep";
import { TheriolabStep } from "@/components/steps/TheriolabStep";
import { UltrasoundStep } from "@/components/steps/UltrasoundStep";
import { XRayStep } from "@/components/steps/XRayStep";
import { TreatmentStep } from "@/components/steps/TreatmentStep";
import { SummaryStep } from "@/components/steps/SummaryStep";

const steps = [
  { id: "biodata",    title: "1. Biodata",       component: BiodataStep },
  { id: "history",    title: "2. History",        component: HistoryStep },
  { id: "vaccination",title: "3. Prophylaxis",    component: VaccinationStep },
  { id: "vitals",     title: "4. Vital Signs",    component: VitalSignsStep },
  { id: "clinical",   title: "5. Clinical",       component: ClinicalSignsStep },
  { id: "lab",        title: "6. Lab Reports",    component: LabReportsStep },
  { id: "theriolab",  title: "7. Therio Lab",      component: TheriolabStep },
  { id: "ultrasound", title: "8. Ultrasound",     component: UltrasoundStep },
  { id: "xray",       title: "9. X-Ray",          component: XRayStep },
  { id: "treatment",  title: "10. Treatment",     component: TreatmentStep },
  { id: "summary",    title: "11. Summary",       component: SummaryStep }
];

export default function DogForm() {
  const [location, setLocation] = useLocation();
  const { id } = useParams();
  const isNewVisit = location.endsWith("/newvisit");
  const isEditing = id && id !== "new" && !isNewVisit;
  const { addDog, updateDog, getDog, addVisit, archiveCurrentAsVisit } = useDogRecords();
  
  const [currentStep, setCurrentStep] = useState(isNewVisit ? 3 : 0);
  const [saveMessage, setSaveMessage] = useState("");

  const emptyRecord = createEmptyDogRecord() as DogRecord;

  const methods = useForm<DogRecord>({
    defaultValues: emptyRecord
  });

  useEffect(() => {
    if (isEditing || isNewVisit) {
      const dog = getDog(id!);
      if (dog) {
        if (isNewVisit) {
          const empty = createEmptyDogRecord() as DogRecord;
          methods.reset({
            ...empty,
            biodata: { ...dog.biodata },
            history: { ...dog.history },
            vaccination: { ...dog.vaccination },
          });
          setCurrentStep(3);
        } else {
          methods.reset(dog);
        }
      } else {
        setLocation("/dogs");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, isEditing, isNewVisit]);

  const autoSave = () => {
    const data = methods.getValues();
    if (isNewVisit) {
      return;
    }
    if (isEditing) {
      updateDog(id!, data);
    } else if (data.biodata?.name) {
      const newDog = addDog(data);
      setLocation(`/dogs/${newDog.id}/edit`, { replace: true });
    }
    setSaveMessage("Draft saved");
    setTimeout(() => setSaveMessage(""), 2000);
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      if (!isNewVisit) autoSave();
      setCurrentStep(s => s + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      handleFinalSave();
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      if (!isNewVisit) autoSave();
      setCurrentStep(s => s - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFinalSave = () => {
    const data = methods.getValues();

    if (isNewVisit && id) {
      archiveCurrentAsVisit(id);
      const visitData = extractVisitData(data as DogRecord);
      addVisit(id, visitData);
      setLocation(`/dogs/${id}`);
      return;
    }

    if (isEditing) {
      updateDog(id!, data);
      setLocation(`/dogs/${id}`);
    } else {
      const newDog = addDog(data);
      setLocation(`/dogs/${newDog.id}`);
    }
  };

  const CurrentStepComponent = steps[currentStep].component;

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto">
      <div className="mb-8 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2 flex items-center gap-3">
            {isNewVisit ? (
              <>
                <PlusCircle className="w-7 h-7 text-primary" />
                Add New Visit
              </>
            ) : isEditing ? "Edit Medical Record" : "New K9 Entry"}
          </h1>
          <p className="text-muted-foreground">
            {isNewVisit
              ? "Record new clinical data for this visit. Previous visit data is preserved."
              : "Complete all required sections of the medical dossier."}
          </p>
        </div>
        {saveMessage && (
          <div className="text-emerald-600 dark:text-emerald-400 text-sm font-medium bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            {saveMessage}
          </div>
        )}
      </div>

      {isNewVisit && (
        <div className="mb-6 p-4 rounded-xl border flex items-start gap-3"
          style={{ background: "var(--surface-subtle)", borderColor: "var(--divider)" }}>
          <PlusCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-foreground">New Visit Mode</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Biodata, history and prophylaxis are carried forward. Fill in today's clinical findings and save to add a new dated entry to this dog's visit history.
            </p>
          </div>
        </div>
      )}

      <StepIndicator 
        currentStep={currentStep} 
        totalSteps={steps.length} 
        steps={steps.map(s => s.title.split(". ")[1])} 
      />

      <div className="flex flex-col lg:flex-row gap-6">
        <GlassCard className="hidden lg:block w-64 h-fit p-4 sticky top-8 flex-shrink-0">
          <h3 className="font-bold text-foreground mb-4 flex items-center pb-2" style={{ borderBottom: "1px solid var(--divider)" }}>
            <ShieldAlert className="w-4 h-4 mr-2 text-primary" /> Sections
          </h3>
          <nav className="space-y-1">
            {steps.map((step, idx) => {
              const isDisabledInVisit = isNewVisit && idx < 3;
              return (
                <button
                  key={step.id}
                  onClick={() => {
                    if (isDisabledInVisit) return;
                    if (!isNewVisit) autoSave();
                    setCurrentStep(idx);
                  }}
                  disabled={isDisabledInVisit}
                  className={cn(
                    "w-full text-left px-3 py-2 rounded-lg transition-colors text-sm font-medium",
                    isDisabledInVisit
                      ? "opacity-30 cursor-not-allowed text-muted-foreground"
                      : idx === currentStep
                        ? "bg-primary/15 text-primary border border-primary/25"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent/10"
                  )}
                  data-testid={`button-step-${idx}`}
                >
                  {step.title}
                  {isDisabledInVisit && <span className="ml-1 text-xs opacity-60">(carried)</span>}
                </button>
              );
            })}
          </nav>
        </GlassCard>

        <div className="flex-1">
          <GlassCard className="p-6 md:p-8 min-h-[500px] flex flex-col relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            
            <FormProvider {...methods}>
              <form className="flex-1 flex flex-col" onSubmit={(e) => e.preventDefault()}>
                <div className="flex-1 relative z-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.2 }}
                    >
                      <CurrentStepComponent />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex justify-between mt-10 pt-6 relative z-10" style={{ borderTop: "1px solid var(--divider)" }}>
                  <Button 
                    type="button"
                    variant="outline" 
                    onClick={handleBack} 
                    disabled={currentStep === 0 || (isNewVisit && currentStep <= 3)}
                    className="border-border text-muted-foreground hover:text-foreground"
                    data-testid="button-back"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                  </Button>

                  <div className="space-x-3">
                    {!isNewVisit && (
                      <Button 
                        type="button"
                        variant="ghost" 
                        onClick={autoSave}
                        className="text-muted-foreground hover:text-foreground"
                        data-testid="button-save-draft"
                      >
                        <Save className="w-4 h-4 mr-2" /> Save Draft
                      </Button>
                    )}
                    
                    <Button 
                      type="button"
                      onClick={handleNext}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground border-0 shadow-lg"
                      data-testid="button-next"
                    >
                      {currentStep === steps.length - 1 ? (
                        isNewVisit ? (
                          <><PlusCircle className="w-4 h-4 mr-2" /> Save Visit</>
                        ) : (
                          <>Complete & Save <Save className="w-4 h-4 ml-2" /></>
                        )
                      ) : (
                        <>Next <ChevronRight className="w-4 h-4 ml-2" /></>
                      )}
                    </Button>
                  </div>
                </div>
              </form>
            </FormProvider>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
