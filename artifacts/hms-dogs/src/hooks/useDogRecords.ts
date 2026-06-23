import { useState } from "react";
import { generateId } from "@/lib/dogUtils";

export interface VisitRecord {
  id: string;
  visitDate: string;
  visitNumber: number;
  vitalSigns: {
    temp: string;
    pulse: string;
    resp: string;
    crt: string;
  };
  clinicalSigns: {
    feeding: "Normal" | "Low" | "Off" | "";
    notes: string;
    fever: boolean; hypothermia: boolean; lethargy: boolean; weakness: boolean;
    weight_loss: boolean; weight_gain: boolean; dehydration: boolean;
    poor_body_condition: boolean; exercise_intolerance: boolean;
    anorexia: boolean; inappetence: boolean; debility: boolean;
    pruritus: boolean; alopecia: boolean; erythema: boolean; scaling: boolean;
    crusting: boolean; ulceration: boolean; hyperpigmentation: boolean;
    nodules_masses: boolean; poor_coat_quality: boolean; excessive_hair_loss: boolean;
    lameness: boolean; stiffness: boolean; swelling_joints: boolean;
    pain_on_movement: boolean; muscle_atrophy: boolean; muscle_tremors: boolean;
    reluctance_to_move: boolean; abnormal_gait: boolean; fractures: boolean;
    joint_instability: boolean; luxation: boolean;
    seizures: boolean; ataxia: boolean; paresis: boolean; paralysis: boolean;
    tremors: boolean; head_tilt: boolean; head_sciezers: boolean; nystagmus: boolean;
    circling: boolean; behavioral_changes: boolean; loss_of_consciousness: boolean;
    hyperesthesia: boolean;
    cv_exercise_intolerance: boolean; cv_cyanosis: boolean; weak_pulses: boolean;
    tachycardia: boolean; bradycardia: boolean; heart_murmur: boolean; ascites: boolean;
    coughing: boolean; sneezing: boolean; dyspnea: boolean; tachypnea: boolean;
    nasal_discharge: boolean; open_mouth_breathing: boolean; wheezing: boolean;
    resp_cyanosis: boolean; resp_exercise_intolerance: boolean; pneumonia: boolean;
    vomiting: boolean; diarrhea: boolean; constipation: boolean; tenesmus: boolean;
    flatulence: boolean; abdominal_pain: boolean; abdominal_distension: boolean;
    dysphagia: boolean; melena: boolean;
    polyuria: boolean; oliguria: boolean; anuria: boolean; dysuria: boolean;
    hematuria: boolean; urinary_incontinence: boolean; foul_smelling_urine: boolean;
    infertility: boolean; abnormal_estrous_cycle: boolean; vaginal_discharge: boolean;
    dystokia: boolean; testicular_enlargement: boolean; testicular_atrophy: boolean;
    penile_discharge: boolean; abortion: boolean; poor_libido: boolean; tvt: boolean;
    endo_polyuria: boolean; polydipsia: boolean; polyphagia: boolean;
    weight_changes: boolean; endo_alopecia: boolean; heat_intolerance: boolean;
    cold_intolerance: boolean; hyperactivity: boolean; endo_lethargy: boolean;
    pot_bellied_appearance: boolean;
    pale_mucous_membranes: boolean; petechiae: boolean; ecchymosis: boolean;
    lymphadenopathy: boolean;
    eye_redness: boolean; ocular_discharge: boolean; blindness: boolean;
    squinting: boolean; cloudiness: boolean; excessive_tearing: boolean;
    protrusion_of_eyeball: boolean;
    head_shaking: boolean; ear_scratching: boolean; ear_discharge: boolean;
    foul_odour: boolean;
    halitosis: boolean; drooling: boolean; difficulty_chewing: boolean;
    oral_bleeding: boolean; gingival_redness: boolean; tooth_loss: boolean;
  };
  labReports: {
    hb: string; tlc: string; dlc_neutrophils: string; dlc_lymphocytes: string;
    dlc_monocytes: string; dlc_eosinophils: string; platelets: string;
    wbc: string; lym_pct: string; mid_pct: string; gran_pct: string;
    lym_abs: string; mid_abs: string; gran_abs: string;
    rbc: string; hgb: string; hct: string; mcv: string; mch: string; mchc: string;
    rdw_cv: string; rdw_sd: string; plt: string; mpv: string; pdw: string;
    pct: string; p_lcr: string; p_lcc: string;
    alt: string; ast: string; alp: string; total_protein: string; albumin: string;
    bilirubin: string; ggt: string; bun: string; creatinine: string;
    sodium: string; potassium: string; uric_acid: string; chloride: string;
    tsh: string; t4: string; cholesterol: string; triglycerides: string;
    cpv_ab: string; cprogesterone: string; tsh_rapid: string; nt_pro_bnp: string;
    cpl_20: string; canine_t4: string; cdv_ag: string; cav_ab: string; ccortisol: string;
    rapid_cdv: string; rapid_cpv: string;
    urine_color: string; urine_clarity: string; urine_odor: string; urine_volume: string;
    urine_specific_gravity: string; urine_ph: string; urine_protein: string;
    urine_glucose: string; urine_ketones: string; urine_blood: string;
    urine_bilirubin_chem: string; urine_urobilinogen: string; urine_nitrites: string;
    urine_cast: string; urine_crystals: string;
    skin_infection: string; skin_microscopic: string; skin_uv: string;
    fecal_consistency: string; fecal_color: string; fecal_odor: string; fecal_worms: string;
    fecal_direct_smear: string; fecal_sedimentation: string; fecal_parasites: string;
    otoscopy: string; ophthalmoscopy: string;
    blood_babesiosis: string; blood_ehrlichiosis: string; blood_trypanosomiasis: string;
  };
  theriolab: {
    semen_volume: string; semen_color: string; semen_ph: string;
    sperm_motility: string; sperm_concentration: string; sperm_morphology: string;
    vaginal_cytology: string; ai_stud: string; ai_female: string;
    ai_date: string; ai_result: string;
  };
  ultrasound: {
    reproductive: "Normal" | "Pregnant" | "Abnormal" | "Not Examined" | "";
    reproductive_notes: string; pregnancy_mating_date: string; pregnancy_days: string;
    liver: "Normal" | "Enlarged" | "Fatty" | "Cirrhotic" | "Not Examined" | "";
    kidney: "Normal" | "Enlarged" | "Cysts" | "Calculi" | "Not Examined" | "";
    spleen: "Normal" | "Enlarged" | "Lesion" | "Not Examined" | "";
    git: "Inflamation" | "Foreign Body" | "Constipation / Blockage" | "Normal" | "";
    urinary_bladder: string; notes: string;
  };
  xray: {
    skull: "Normal" | "Fracture" | "Trauma" | "Not Examined" | "";
    neck: "Normal" | "Fracture" | "Trauma" | "Spondylosis" | "Not Examined" | "";
    vertebrae: "Normal" | "Fracture" | "Trauma" | "Spondylosis" | "Not Examined" | "";
    forelimbs: "Normal" | "Fracture" | "Trauma" | "Arthritis" | "Not Examined" | "";
    hindlimbs: "Normal" | "Fracture" | "Trauma" | "Arthritis" | "Not Examined" | "";
    notes: string;
  };
  treatment: {
    medications: Array<{
      id?: string; name: string; pvmsNumber: string; customName: string;
      dose: string; route: string; frequency: string; duration: string; notes: string;
    }>;
    procedures: string;
  };
  summary: {
    diagnosis: string;
    prognosis: "Good" | "Fair" | "Guarded" | "Poor" | "";
    followUpDate: string; treatingVet: string; remarks: string; completed: boolean;
  };
}

export interface DogRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  
  biodata: {
    name: string;
    dogId: string;
    breed: string;
    sex: "Male" | "Female" | "";
    age_years: string;
    age_months: string;
    location: string;
    breeding: string;
    training: string;
    length: string;
    height: string;
    weight: string;
    cat: string;
  };
  
  history: {
    notes: string;
  };
  
  vaccination: {
    wk6: { done: boolean; date: string; vaccine: string };
    wk9: { done: boolean; date: string; vaccine: string };
    wk12: { done: boolean; date: string; vaccine: string };
    wk15: { done: boolean; date: string; vaccine: string };
    annuals: Array<{ done: boolean; date: string; vaccine: string }>;
    dw3: { done: boolean; date: string; medicine: string };
    dw6: { done: boolean; date: string; medicine: string };
    dw9: { done: boolean; date: string; medicine: string };
    dw12: { done: boolean; date: string; medicine: string };
    dewormingMonths: Array<{ done: boolean; date: string; medicine: string }>;
    monthVaccinations: Array<{ done: boolean; date: string; medicine: string }>;
    pm_imizol: { done: boolean; date: string };
    pm_vibramycin: { done: boolean; date: string };
    pm_ivomec: { done: boolean; date: string };
  };
  
  vitalSigns: {
    temp: string;
    pulse: string;
    resp: string;
    crt: string;
  };
  
  clinicalSigns: {
    feeding: "Normal" | "Low" | "Off" | "";
    notes: string;
    fever: boolean; hypothermia: boolean; lethargy: boolean; weakness: boolean;
    weight_loss: boolean; weight_gain: boolean; dehydration: boolean;
    poor_body_condition: boolean; exercise_intolerance: boolean;
    anorexia: boolean; inappetence: boolean; debility: boolean;
    pruritus: boolean; alopecia: boolean; erythema: boolean; scaling: boolean;
    crusting: boolean; ulceration: boolean; hyperpigmentation: boolean;
    nodules_masses: boolean; poor_coat_quality: boolean; excessive_hair_loss: boolean;
    lameness: boolean; stiffness: boolean; swelling_joints: boolean;
    pain_on_movement: boolean; muscle_atrophy: boolean; muscle_tremors: boolean;
    reluctance_to_move: boolean; abnormal_gait: boolean; fractures: boolean;
    joint_instability: boolean; luxation: boolean;
    seizures: boolean; ataxia: boolean; paresis: boolean; paralysis: boolean;
    tremors: boolean; head_tilt: boolean; head_sciezers: boolean; nystagmus: boolean;
    circling: boolean; behavioral_changes: boolean; loss_of_consciousness: boolean;
    hyperesthesia: boolean;
    cv_exercise_intolerance: boolean; cv_cyanosis: boolean; weak_pulses: boolean;
    tachycardia: boolean; bradycardia: boolean; heart_murmur: boolean; ascites: boolean;
    coughing: boolean; sneezing: boolean; dyspnea: boolean; tachypnea: boolean;
    nasal_discharge: boolean; open_mouth_breathing: boolean; wheezing: boolean;
    resp_cyanosis: boolean; resp_exercise_intolerance: boolean; pneumonia: boolean;
    vomiting: boolean; diarrhea: boolean; constipation: boolean; tenesmus: boolean;
    flatulence: boolean; abdominal_pain: boolean; abdominal_distension: boolean;
    dysphagia: boolean; melena: boolean;
    polyuria: boolean; oliguria: boolean; anuria: boolean; dysuria: boolean;
    hematuria: boolean; urinary_incontinence: boolean; foul_smelling_urine: boolean;
    infertility: boolean; abnormal_estrous_cycle: boolean; vaginal_discharge: boolean;
    dystokia: boolean; testicular_enlargement: boolean; testicular_atrophy: boolean;
    penile_discharge: boolean; abortion: boolean; poor_libido: boolean; tvt: boolean;
    endo_polyuria: boolean; polydipsia: boolean; polyphagia: boolean;
    weight_changes: boolean; endo_alopecia: boolean; heat_intolerance: boolean;
    cold_intolerance: boolean; hyperactivity: boolean; endo_lethargy: boolean;
    pot_bellied_appearance: boolean;
    pale_mucous_membranes: boolean; petechiae: boolean; ecchymosis: boolean;
    lymphadenopathy: boolean;
    eye_redness: boolean; ocular_discharge: boolean; blindness: boolean;
    squinting: boolean; cloudiness: boolean; excessive_tearing: boolean;
    protrusion_of_eyeball: boolean;
    head_shaking: boolean; ear_scratching: boolean; ear_discharge: boolean;
    foul_odour: boolean;
    halitosis: boolean; drooling: boolean; difficulty_chewing: boolean;
    oral_bleeding: boolean; gingival_redness: boolean; tooth_loss: boolean;
  };
  
  labReports: {
    hb: string; tlc: string; dlc_neutrophils: string; dlc_lymphocytes: string;
    dlc_monocytes: string; dlc_eosinophils: string; platelets: string;
    wbc: string; lym_pct: string; mid_pct: string; gran_pct: string;
    lym_abs: string; mid_abs: string; gran_abs: string;
    rbc: string; hgb: string; hct: string; mcv: string; mch: string; mchc: string;
    rdw_cv: string; rdw_sd: string; plt: string; mpv: string; pdw: string;
    pct: string; p_lcr: string; p_lcc: string;
    alt: string; ast: string; alp: string; total_protein: string; albumin: string;
    bilirubin: string; ggt: string; bun: string; creatinine: string;
    sodium: string; potassium: string; uric_acid: string; chloride: string;
    tsh: string; t4: string; cholesterol: string; triglycerides: string;
    cpv_ab: string; cprogesterone: string; tsh_rapid: string; nt_pro_bnp: string;
    cpl_20: string; canine_t4: string; cdv_ag: string; cav_ab: string; ccortisol: string;
    rapid_cdv: string; rapid_cpv: string;
    urine_color: string; urine_clarity: string; urine_odor: string; urine_volume: string;
    urine_specific_gravity: string; urine_ph: string; urine_protein: string;
    urine_glucose: string; urine_ketones: string; urine_blood: string;
    urine_bilirubin_chem: string; urine_urobilinogen: string; urine_nitrites: string;
    urine_cast: string; urine_crystals: string;
    skin_infection: string; skin_microscopic: string; skin_uv: string;
    fecal_consistency: string; fecal_color: string; fecal_odor: string; fecal_worms: string;
    fecal_direct_smear: string; fecal_sedimentation: string; fecal_parasites: string;
    otoscopy: string; ophthalmoscopy: string;
    blood_babesiosis: string; blood_ehrlichiosis: string; blood_trypanosomiasis: string;
  };

  theriolab: {
    semen_volume: string; semen_color: string; semen_ph: string;
    sperm_motility: string; sperm_concentration: string; sperm_morphology: string;
    vaginal_cytology: string; ai_stud: string; ai_female: string;
    ai_date: string; ai_result: string;
  };

  ultrasound: {
    reproductive: "Normal" | "Pregnant" | "Abnormal" | "Not Examined" | "";
    reproductive_notes: string; pregnancy_mating_date: string; pregnancy_days: string;
    liver: "Normal" | "Enlarged" | "Fatty" | "Cirrhotic" | "Not Examined" | "";
    kidney: "Normal" | "Enlarged" | "Cysts" | "Calculi" | "Not Examined" | "";
    spleen: "Normal" | "Enlarged" | "Lesion" | "Not Examined" | "";
    git: "Inflamation" | "Foreign Body" | "Constipation / Blockage" | "Normal" | "";
    urinary_bladder: string; notes: string;
  };
  
  xray: {
    skull: "Normal" | "Fracture" | "Trauma" | "Not Examined" | "";
    neck: "Normal" | "Fracture" | "Trauma" | "Spondylosis" | "Not Examined" | "";
    vertebrae: "Normal" | "Fracture" | "Trauma" | "Spondylosis" | "Not Examined" | "";
    forelimbs: "Normal" | "Fracture" | "Trauma" | "Arthritis" | "Not Examined" | "";
    hindlimbs: "Normal" | "Fracture" | "Trauma" | "Arthritis" | "Not Examined" | "";
    notes: string;
  };
  
  treatment: {
    medications: Array<{
      id?: string; name: string; pvmsNumber: string; customName: string;
      dose: string; route: string; frequency: string; duration: string; notes: string;
    }>;
    procedures: string;
  };
  
  summary: {
    diagnosis: string;
    prognosis: "Good" | "Fair" | "Guarded" | "Poor" | "";
    followUpDate: string; treatingVet: string; remarks: string; completed: boolean;
  };

  visits: VisitRecord[];
}

export const createEmptyDogRecord = (): Partial<DogRecord> => ({
  biodata: {
    name: "", dogId: "", breed: "", sex: "", age_years: "", age_months: "", location: "", breeding: "", training: "", length: "", height: "", weight: "", cat: ""
  },
  history: { notes: "" },
  vaccination: {
    wk6: { done: false, date: "", vaccine: "" },
    wk9: { done: false, date: "", vaccine: "" },
    wk12: { done: false, date: "", vaccine: "" },
    wk15: { done: false, date: "", vaccine: "" },
    annuals: [{ done: false, date: "", vaccine: "" }],
    dw3: { done: false, date: "", medicine: "" },
    dw6: { done: false, date: "", medicine: "" },
    dw9: { done: false, date: "", medicine: "" },
    dw12: { done: false, date: "", medicine: "" },
    dewormingMonths: [],
    monthVaccinations: [{ done: false, date: "", medicine: "" }],
    pm_imizol: { done: false, date: "" },
    pm_vibramycin: { done: false, date: "" },
    pm_ivomec: { done: false, date: "" }
  },
  vitalSigns: { temp: "", pulse: "", resp: "", crt: "" },
  clinicalSigns: {
    feeding: "", notes: "",
    fever: false, hypothermia: false, lethargy: false, weakness: false,
    weight_loss: false, weight_gain: false, dehydration: false, poor_body_condition: false,
    exercise_intolerance: false, anorexia: false, inappetence: false, debility: false,
    pruritus: false, alopecia: false, erythema: false, scaling: false,
    crusting: false, ulceration: false, hyperpigmentation: false, nodules_masses: false,
    poor_coat_quality: false, excessive_hair_loss: false,
    lameness: false, stiffness: false, swelling_joints: false, pain_on_movement: false,
    muscle_atrophy: false, muscle_tremors: false, reluctance_to_move: false,
    abnormal_gait: false, fractures: false, joint_instability: false, luxation: false,
    seizures: false, ataxia: false, paresis: false, paralysis: false,
    tremors: false, head_tilt: false, head_sciezers: false, nystagmus: false,
    circling: false, behavioral_changes: false, loss_of_consciousness: false, hyperesthesia: false,
    cv_exercise_intolerance: false, cv_cyanosis: false, weak_pulses: false,
    tachycardia: false, bradycardia: false, heart_murmur: false, ascites: false,
    coughing: false, sneezing: false, dyspnea: false, tachypnea: false,
    nasal_discharge: false, open_mouth_breathing: false, wheezing: false,
    resp_cyanosis: false, resp_exercise_intolerance: false, pneumonia: false,
    vomiting: false, diarrhea: false, constipation: false, tenesmus: false,
    flatulence: false, abdominal_pain: false, abdominal_distension: false,
    dysphagia: false, melena: false,
    polyuria: false, oliguria: false, anuria: false, dysuria: false,
    hematuria: false, urinary_incontinence: false, foul_smelling_urine: false,
    infertility: false, abnormal_estrous_cycle: false, vaginal_discharge: false,
    dystokia: false, testicular_enlargement: false, testicular_atrophy: false,
    penile_discharge: false, abortion: false, poor_libido: false, tvt: false,
    endo_polyuria: false, polydipsia: false, polyphagia: false, weight_changes: false,
    endo_alopecia: false, heat_intolerance: false, cold_intolerance: false,
    hyperactivity: false, endo_lethargy: false, pot_bellied_appearance: false,
    pale_mucous_membranes: false, petechiae: false, ecchymosis: false, lymphadenopathy: false,
    eye_redness: false, ocular_discharge: false, blindness: false, squinting: false,
    cloudiness: false, excessive_tearing: false, protrusion_of_eyeball: false,
    head_shaking: false, ear_scratching: false, ear_discharge: false, foul_odour: false,
    halitosis: false, drooling: false, difficulty_chewing: false,
    oral_bleeding: false, gingival_redness: false, tooth_loss: false,
  },
  labReports: {
    hb: "", tlc: "", dlc_neutrophils: "", dlc_lymphocytes: "", dlc_monocytes: "", dlc_eosinophils: "",
    platelets: "",
    wbc: "", lym_pct: "", mid_pct: "", gran_pct: "",
    lym_abs: "", mid_abs: "", gran_abs: "",
    rbc: "", hgb: "", hct: "",
    mcv: "", mch: "", mchc: "",
    rdw_cv: "", rdw_sd: "",
    plt: "", mpv: "", pdw: "", pct: "", p_lcr: "", p_lcc: "",
    alt: "", ast: "", alp: "", total_protein: "", albumin: "", bilirubin: "", ggt: "", bun: "", creatinine: "",
    sodium: "", potassium: "", uric_acid: "", chloride: "",
    tsh: "", t4: "", cholesterol: "", triglycerides: "",
    cpv_ab: "", cprogesterone: "", tsh_rapid: "", nt_pro_bnp: "",
    cpl_20: "", canine_t4: "", cdv_ag: "", cav_ab: "", ccortisol: "",
    rapid_cdv: "", rapid_cpv: "",
    urine_color: "", urine_clarity: "", urine_odor: "", urine_volume: "", urine_specific_gravity: "",
    urine_ph: "", urine_protein: "", urine_glucose: "", urine_ketones: "", urine_blood: "",
    urine_bilirubin_chem: "", urine_urobilinogen: "", urine_nitrites: "",
    urine_cast: "", urine_crystals: "",
    skin_infection: "", skin_microscopic: "", skin_uv: "",
    fecal_consistency: "", fecal_color: "", fecal_odor: "", fecal_worms: "",
    fecal_direct_smear: "", fecal_sedimentation: "", fecal_parasites: "",
    otoscopy: "", ophthalmoscopy: "",
    blood_babesiosis: "", blood_ehrlichiosis: "", blood_trypanosomiasis: ""
  },
  theriolab: {
    semen_volume: "", semen_color: "", semen_ph: "",
    sperm_motility: "", sperm_concentration: "", sperm_morphology: "",
    vaginal_cytology: "",
    ai_stud: "", ai_female: "", ai_date: "", ai_result: "",
  },
  ultrasound: { reproductive: "", reproductive_notes: "", pregnancy_mating_date: "", pregnancy_days: "", liver: "", kidney: "", spleen: "", git: "", urinary_bladder: "", notes: "" },
  xray: { skull: "", neck: "", vertebrae: "", forelimbs: "", hindlimbs: "", notes: "" },
  treatment: { medications: [], procedures: "" },
  summary: { diagnosis: "", prognosis: "", followUpDate: "", treatingVet: "", remarks: "", completed: false },
  visits: [],
});

export function extractVisitData(dog: DogRecord): Omit<VisitRecord, "id" | "visitDate" | "visitNumber"> {
  return {
    vitalSigns: { ...dog.vitalSigns },
    clinicalSigns: { ...dog.clinicalSigns },
    labReports: { ...dog.labReports },
    theriolab: { ...dog.theriolab },
    ultrasound: { ...dog.ultrasound },
    xray: { ...dog.xray },
    treatment: { medications: [...(dog.treatment?.medications ?? [])], procedures: dog.treatment?.procedures ?? "" },
    summary: { ...dog.summary },
  };
}

const STORAGE_KEY = "hms_dogs";

export function useDogRecords() {
  const [dogs, setDogs] = useState<DogRecord[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed: DogRecord[] = JSON.parse(stored);
        return parsed.map(d => ({ visits: [], ...d }));
      } catch { return []; }
    }
    return [];
  });

  const saveDogs = (newDogs: DogRecord[]) => {
    setDogs(newDogs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newDogs));
  };

  const addDog = (dog: Omit<DogRecord, "id" | "createdAt" | "updatedAt">): DogRecord => {
    const now = new Date().toISOString();
    const newDog: DogRecord = {
      visits: [],
      ...dog,
      id: generateId(),
      createdAt: now,
      updatedAt: now,
    } as DogRecord;
    
    saveDogs([...dogs, newDog]);
    return newDog;
  };

  const updateDog = (id: string, updates: Partial<DogRecord>) => {
    const updatedDogs = dogs.map(d => {
      if (d.id === id) {
        return { visits: [], ...d, ...updates, updatedAt: new Date().toISOString() };
      }
      return d;
    });
    saveDogs(updatedDogs);
  };

  const addVisit = (dogId: string, clinicalData: Omit<VisitRecord, "id" | "visitDate" | "visitNumber">): VisitRecord => {
    const now = new Date().toISOString();
    const updatedDogs = dogs.map(d => {
      if (d.id === dogId) {
        const existingVisits = d.visits ?? [];
        const newVisit: VisitRecord = {
          ...clinicalData,
          id: generateId(),
          visitDate: now,
          visitNumber: existingVisits.length + 1,
        };
        return {
          ...d,
          ...clinicalData,
          visits: [...existingVisits, newVisit],
          updatedAt: now,
        };
      }
      return d;
    });
    saveDogs(updatedDogs);
    const dog = updatedDogs.find(d => d.id === dogId);
    return dog!.visits[dog!.visits.length - 1];
  };

  const archiveCurrentAsVisit = (dogId: string): void => {
    const dog = dogs.find(d => d.id === dogId);
    if (!dog) return;
    const existingVisits = dog.visits ?? [];
    if (existingVisits.length > 0) return;
    const visitData = extractVisitData(dog);
    const hasData = dog.vitalSigns?.temp || dog.summary?.diagnosis || dog.treatment?.medications?.length;
    if (!hasData) return;
    const now = new Date().toISOString();
    const firstVisit: VisitRecord = {
      ...visitData,
      id: generateId(),
      visitDate: dog.createdAt || now,
      visitNumber: 1,
    };
    const updatedDogs = dogs.map(d => {
      if (d.id === dogId) {
        return { ...d, visits: [firstVisit], updatedAt: now };
      }
      return d;
    });
    saveDogs(updatedDogs);
  };

  const deleteDog = (id: string) => {
    saveDogs(dogs.filter(d => d.id !== id));
  };

  const getDog = (id: string) => {
    return dogs.find(d => d.id === id);
  };

  return { dogs, addDog, updateDog, deleteDog, getDog, addVisit, archiveCurrentAsVisit, setDogs: saveDogs };
}
