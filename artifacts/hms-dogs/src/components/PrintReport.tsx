import { DogRecord } from "@/hooks/useDogRecords";
import { formatDate } from "@/lib/dogUtils";

interface PrintReportProps {
  dog: DogRecord;
}

const Row = ({ label, value }: { label: string; value?: string | number }) => (
  <tr>
    <td className="font-semibold py-0.5 pr-2 w-2/5 align-top text-gray-700">{label}:</td>
    <td className="py-0.5 align-top">{value || "-"}</td>
  </tr>
);

const SectionTitle = ({ num, title }: { num: string; title: string }) => (
  <h2 className="text-base font-bold border-b-2 border-black mb-2 pb-1 mt-4">{num}. {title}</h2>
);

const SubTitle = ({ title }: { title: string }) => (
  <h3 className="text-sm font-semibold underline mb-1 mt-2 text-gray-800">{title}</h3>
);

const boolList = (obj: Record<string, boolean>, keys: string[], labels: Record<string, string>) => {
  const active = keys.filter(k => obj[k]);
  return active.length ? active.map(k => labels[k]).join(", ") : "None";
};

export function PrintReport({ dog }: PrintReportProps) {
  const cs = dog.clinicalSigns;
  const lab = dog.labReports;
  const th = dog.theriolab;
  const us = dog.ultrasound;

  return (
    <div className="print-only p-6 bg-white text-black font-sans text-sm">

      {/* Header */}
      <div className="text-center border-b-2 border-black pb-3 mb-4">
        <h1 className="text-2xl font-bold uppercase tracking-widest">VIP K9 Medical Dossier</h1>
        <p className="text-gray-500 text-xs mt-1">CONFIDENTIAL MEDICAL RECORD — FOOBAR HMS</p>
      </div>

      {/* Biodata + History */}
      <div className="grid grid-cols-2 gap-6 mb-4">
        <div>
          <SectionTitle num="1" title="Biodata" />
          <table className="w-full text-xs"><tbody>
            <Row label="Name" value={dog.biodata.name} />
            <Row label="K9 ID" value={dog.biodata.dogId} />
            <Row label="Breed" value={dog.biodata.breed} />
            <Row label="Sex" value={dog.biodata.sex} />
            <Row label="Age" value={[dog.biodata.age_years ? `${dog.biodata.age_years}Y` : "", dog.biodata.age_months ? `${dog.biodata.age_months}M` : ""].filter(Boolean).join(" ") || "-"} />
            <Row label="Weight" value={dog.biodata.weight ? `${dog.biodata.weight} kg` : "-"} />
            <Row label="Height" value={dog.biodata.height ? `${dog.biodata.height} cm` : "-"} />
            <Row label="Length" value={dog.biodata.length ? `${dog.biodata.length} cm` : "-"} />
            <Row label="Location" value={dog.biodata.location} />
            <Row label="Training" value={dog.biodata.training} />
            <Row label="CAT" value={dog.biodata.cat} />
            <Row label="Breeding" value={dog.biodata.breeding} />
          </tbody></table>
        </div>
        <div>
          <SectionTitle num="2" title="History" />
          <p className="text-xs whitespace-pre-wrap text-gray-700">{dog.history.notes || "No history provided."}</p>
        </div>
      </div>

      {/* Prophylaxis */}
      <SectionTitle num="3" title="Prophylaxis" />
      <div className="grid grid-cols-2 gap-4 mb-2">
        <div>
          <SubTitle title="Vaccination Schedule" />
          <table className="w-full text-xs border-collapse">
            <thead><tr className="bg-gray-100">
              <th className="border border-gray-300 p-1 text-left">Week</th>
              <th className="border border-gray-300 p-1 text-left">Date</th>
              <th className="border border-gray-300 p-1 text-left">Vaccine</th>
              <th className="border border-gray-300 p-1 text-left">Done</th>
            </tr></thead>
            <tbody>
              {[
                { label: "Wk 6",  v: dog.vaccination.wk6 },
                { label: "Wk 9",  v: dog.vaccination.wk9 },
                { label: "Wk 12", v: dog.vaccination.wk12 },
                { label: "Wk 15", v: dog.vaccination.wk15 },
              ].map(({ label, v }) => (
                <tr key={label}>
                  <td className="border border-gray-300 p-1">{label}</td>
                  <td className="border border-gray-300 p-1">{v.date ? formatDate(v.date) : "-"}</td>
                  <td className="border border-gray-300 p-1">{v.vaccine || "-"}</td>
                  <td className="border border-gray-300 p-1">{v.done ? "✓" : ""}</td>
                </tr>
              ))}
              {dog.vaccination.annuals?.map((v, i) => (
                <tr key={`ann-${i}`}>
                  <td className="border border-gray-300 p-1">Annual {i + 1}</td>
                  <td className="border border-gray-300 p-1">{v.date ? formatDate(v.date) : "-"}</td>
                  <td className="border border-gray-300 p-1">{v.vaccine || "-"}</td>
                  <td className="border border-gray-300 p-1">{v.done ? "✓" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div>
          <SubTitle title="Deworming" />
          <table className="w-full text-xs border-collapse">
            <thead><tr className="bg-gray-100">
              <th className="border border-gray-300 p-1 text-left">Week</th>
              <th className="border border-gray-300 p-1 text-left">Date</th>
              <th className="border border-gray-300 p-1 text-left">Medicine</th>
              <th className="border border-gray-300 p-1 text-left">Done</th>
            </tr></thead>
            <tbody>
              {[
                { label: "Wk 3",  v: dog.vaccination.dw3 },
                { label: "Wk 6",  v: dog.vaccination.dw6 },
                { label: "Wk 9",  v: dog.vaccination.dw9 },
                { label: "Wk 12", v: dog.vaccination.dw12 },
              ].map(({ label, v }) => (
                <tr key={label}>
                  <td className="border border-gray-300 p-1">{label}</td>
                  <td className="border border-gray-300 p-1">{v.date ? formatDate(v.date) : "-"}</td>
                  <td className="border border-gray-300 p-1">{v.medicine || "-"}</td>
                  <td className="border border-gray-300 p-1">{v.done ? "✓" : ""}</td>
                </tr>
              ))}
              {dog.vaccination.dewormingMonths?.map((v, i) => (
                <tr key={`dm-${i}`}>
                  <td className="border border-gray-300 p-1">Month {i + 3}</td>
                  <td className="border border-gray-300 p-1">{v.date ? formatDate(v.date) : "-"}</td>
                  <td className="border border-gray-300 p-1">{v.medicine || "-"}</td>
                  <td className="border border-gray-300 p-1">{v.done ? "✓" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Preventive Med */}
        <div>
          <SubTitle title="Preventive Med (Every 3 Months)" />
          <table className="w-full text-xs border-collapse">
            <thead><tr className="bg-gray-100">
              <th className="border border-gray-300 p-1 text-left">Medicine</th>
              <th className="border border-gray-300 p-1 text-left">Date</th>
              <th className="border border-gray-300 p-1 text-left">Done</th>
            </tr></thead>
            <tbody>
              {[
                { label: "Imizol",     v: dog.vaccination.pm_imizol },
                { label: "Vibramycin", v: dog.vaccination.pm_vibramycin },
                { label: "Ivomec",     v: dog.vaccination.pm_ivomec },
              ].map(({ label, v }) => (
                <tr key={label}>
                  <td className="border border-gray-300 p-1">{label}</td>
                  <td className="border border-gray-300 p-1">{v?.date ? formatDate(v.date) : "-"}</td>
                  <td className="border border-gray-300 p-1">{v?.done ? "✓" : ""}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Vital Signs */}
      <SectionTitle num="4" title="Vital Signs" />
      <div className="grid grid-cols-4 gap-4 mb-4 text-xs">
        {[
          { label: "Temperature", value: dog.vitalSigns.temp ? `${dog.vitalSigns.temp} °F` : "-" },
          { label: "Pulse",       value: dog.vitalSigns.pulse ? `${dog.vitalSigns.pulse} bpm` : "-" },
          { label: "Respiration", value: dog.vitalSigns.resp ? `${dog.vitalSigns.resp} /min` : "-" },
          { label: "CRT",         value: dog.vitalSigns.crt ? `${dog.vitalSigns.crt} s` : "-" },
        ].map(({ label, value }) => (
          <div key={label} className="p-2 rounded border border-gray-300 text-center">
            <div className="font-semibold text-gray-600">{label}</div>
            <div className="text-base font-bold mt-1">{value}</div>
          </div>
        ))}
      </div>

      {/* Clinical Signs */}
      <SectionTitle num="5" title="Clinical Signs" />
      <div className="text-xs mb-1"><span className="font-semibold">Feeding:</span> {cs.feeding || "-"}</div>
      <div className="grid grid-cols-2 gap-2 text-xs mb-2">
        {[
          { title: "General / Systemic", keys: ["fever","hypothermia","lethargy","weakness","weight_loss","weight_gain","dehydration","poor_body_condition","exercise_intolerance","anorexia","inappetence","debility"], labels: { fever:"Fever",hypothermia:"Hypothermia",lethargy:"Lethargy",weakness:"Weakness",weight_loss:"Weight Loss",weight_gain:"Weight Gain",dehydration:"Dehydration",poor_body_condition:"Poor Body Condition",exercise_intolerance:"Exercise Intolerance",anorexia:"Anorexia",inappetence:"Inappetence",debility:"Debility" } },
          { title: "Integumentary", keys: ["pruritus","alopecia","erythema","scaling","crusting","ulceration","hyperpigmentation","nodules_masses","poor_coat_quality","excessive_hair_loss"], labels: { pruritus:"Pruritus",alopecia:"Alopecia",erythema:"Erythema",scaling:"Scaling",crusting:"Crusting",ulceration:"Ulceration",hyperpigmentation:"Hyperpigmentation",nodules_masses:"Nodules/Masses",poor_coat_quality:"Poor Coat Quality",excessive_hair_loss:"Excessive Hair Loss" } },
          { title: "Musculoskeletal", keys: ["lameness","stiffness","swelling_joints","pain_on_movement","muscle_atrophy","muscle_tremors","reluctance_to_move","abnormal_gait","fractures","joint_instability","luxation"], labels: { lameness:"Lameness",stiffness:"Stiffness",swelling_joints:"Swelling Joints",pain_on_movement:"Pain on Movement",muscle_atrophy:"Muscle Atrophy",muscle_tremors:"Muscle Tremors",reluctance_to_move:"Reluctance to Move",abnormal_gait:"Abnormal Gait",fractures:"Fractures",joint_instability:"Joint Instability",luxation:"Luxation" } },
          { title: "Nervous System", keys: ["seizures","ataxia","paresis","paralysis","tremors","head_tilt","nystagmus","circling","behavioral_changes","loss_of_consciousness","hyperesthesia"], labels: { seizures:"Seizures",ataxia:"Ataxia",paresis:"Paresis",paralysis:"Paralysis",tremors:"Tremors",head_tilt:"Head Tilt",nystagmus:"Nystagmus",circling:"Circling",behavioral_changes:"Behavioral Changes",loss_of_consciousness:"Loss of Consciousness",hyperesthesia:"Hyperesthesia" } },
          { title: "Cardiovascular", keys: ["cv_exercise_intolerance","cv_cyanosis","weak_pulses","tachycardia","bradycardia","heart_murmur","ascites"], labels: { cv_exercise_intolerance:"Exercise Intolerance",cv_cyanosis:"Cyanosis",weak_pulses:"Weak Pulses",tachycardia:"Tachycardia",bradycardia:"Bradycardia",heart_murmur:"Heart Murmur",ascites:"Ascites" } },
          { title: "Respiratory", keys: ["coughing","sneezing","dyspnea","tachypnea","nasal_discharge","open_mouth_breathing","wheezing","resp_cyanosis","pneumonia"], labels: { coughing:"Coughing",sneezing:"Sneezing",dyspnea:"Dyspnea",tachypnea:"Tachypnea",nasal_discharge:"Nasal Discharge",open_mouth_breathing:"Open Mouth Breathing",wheezing:"Wheezing",resp_cyanosis:"Cyanosis",pneumonia:"Pneumonia" } },
          { title: "Gastrointestinal", keys: ["vomiting","diarrhea","constipation","tenesmus","flatulence","abdominal_pain","abdominal_distension","dysphagia","melena"], labels: { vomiting:"Vomiting",diarrhea:"Diarrhea",constipation:"Constipation",tenesmus:"Tenesmus",flatulence:"Flatulence",abdominal_pain:"Abdominal Pain",abdominal_distension:"Abdominal Distension",dysphagia:"Dysphagia",melena:"Melena" } },
          { title: "Urinary", keys: ["polyuria","oliguria","anuria","dysuria","hematuria","urinary_incontinence","foul_smelling_urine"], labels: { polyuria:"Polyuria",oliguria:"Oliguria",anuria:"Anuria",dysuria:"Dysuria",hematuria:"Hematuria",urinary_incontinence:"Urinary Incontinence",foul_smelling_urine:"Foul Smelling Urine" } },
          { title: "Reproductive", keys: ["infertility","abnormal_estrous_cycle","vaginal_discharge","dystokia","testicular_enlargement","testicular_atrophy","penile_discharge","abortion","poor_libido","tvt"], labels: { infertility:"Infertility",abnormal_estrous_cycle:"Abnormal Estrous",vaginal_discharge:"Vaginal Discharge",dystokia:"Dystokia",testicular_enlargement:"Testicular Enlargement",testicular_atrophy:"Testicular Atrophy",penile_discharge:"Penile Discharge",abortion:"Abortion",poor_libido:"Poor Libido",tvt:"TVT" } },
          { title: "Eyes / Ears / Oral", keys: ["eye_redness","ocular_discharge","blindness","head_shaking","ear_scratching","ear_discharge","halitosis","drooling","oral_bleeding"], labels: { eye_redness:"Eye Redness",ocular_discharge:"Ocular Discharge",blindness:"Blindness",head_shaking:"Head Shaking",ear_scratching:"Ear Scratching",ear_discharge:"Ear Discharge",halitosis:"Halitosis",drooling:"Drooling",oral_bleeding:"Oral Bleeding" } },
        ].map(({ title, keys, labels }) => {
          const active = keys.filter(k => (cs as unknown as Record<string,boolean>)[k]);
          if (!active.length) return null;
          return (
            <div key={title} className="bg-gray-50 p-1.5 rounded border border-gray-200">
              <span className="font-semibold text-gray-700">{title}: </span>
              {active.map(k => labels[k as keyof typeof labels]).join(", ")}
            </div>
          );
        })}
      </div>
      {cs.notes && <p className="text-xs italic text-gray-600 mb-2">{cs.notes}</p>}

      {/* Lab Reports */}
      <SectionTitle num="6" title="Lab Reports" />

      <div className="grid grid-cols-3 gap-3 text-xs mb-2">
        <div>
          <SubTitle title="CBC" />
          <table className="w-full"><tbody>
            {lab.hb         && <Row label="Hb"          value={lab.hb} />}
            {lab.wbc        && <Row label="WBC"         value={lab.wbc} />}
            {lab.tlc        && <Row label="TLC"         value={lab.tlc} />}
            {lab.rbc        && <Row label="RBC"         value={lab.rbc} />}
            {lab.hgb        && <Row label="HGB"         value={lab.hgb} />}
            {lab.hct        && <Row label="HCT"         value={lab.hct} />}
            {lab.mcv        && <Row label="MCV"         value={lab.mcv} />}
            {lab.mch        && <Row label="MCH"         value={lab.mch} />}
            {lab.mchc       && <Row label="MCHC"        value={lab.mchc} />}
            {lab.rdw_cv     && <Row label="RDW-CV"      value={lab.rdw_cv} />}
            {lab.rdw_sd     && <Row label="RDW-SD"      value={lab.rdw_sd} />}
            {lab.platelets  && <Row label="Platelets"   value={lab.platelets} />}
            {lab.plt        && <Row label="PLT"         value={lab.plt} />}
            {lab.mpv        && <Row label="MPV"         value={lab.mpv} />}
            {lab.pdw        && <Row label="PDW"         value={lab.pdw} />}
            {lab.pct        && <Row label="PCT"         value={lab.pct} />}
            {lab.p_lcr      && <Row label="P-LCR"       value={lab.p_lcr} />}
            {lab.p_lcc      && <Row label="P-LCC"       value={lab.p_lcc} />}
          </tbody></table>
          <SubTitle title="DLC" />
          <table className="w-full"><tbody>
            {lab.dlc_neutrophils  && <Row label="Neutrophils"  value={lab.dlc_neutrophils} />}
            {lab.dlc_lymphocytes  && <Row label="Lymphocytes"  value={lab.dlc_lymphocytes} />}
            {lab.dlc_monocytes    && <Row label="Monocytes"    value={lab.dlc_monocytes} />}
            {lab.dlc_eosinophils  && <Row label="Eosinophils"  value={lab.dlc_eosinophils} />}
            {lab.lym_pct && <Row label="LYM%" value={lab.lym_pct} />}
            {lab.mid_pct && <Row label="MID%" value={lab.mid_pct} />}
            {lab.gran_pct && <Row label="GRAN%" value={lab.gran_pct} />}
            {lab.lym_abs && <Row label="LYM#" value={lab.lym_abs} />}
            {lab.mid_abs && <Row label="MID#" value={lab.mid_abs} />}
            {lab.gran_abs && <Row label="GRAN#" value={lab.gran_abs} />}
          </tbody></table>
        </div>

        <div>
          <SubTitle title="LFT" />
          <table className="w-full"><tbody>
            {lab.alt           && <Row label="ALT"          value={lab.alt} />}
            {lab.ast           && <Row label="AST"          value={lab.ast} />}
            {lab.alp           && <Row label="ALP"          value={lab.alp} />}
            {lab.total_protein && <Row label="Total Protein" value={lab.total_protein} />}
            {lab.albumin       && <Row label="Albumin"      value={lab.albumin} />}
            {lab.bilirubin     && <Row label="Bilirubin"    value={lab.bilirubin} />}
            {lab.ggt           && <Row label="GGT"          value={lab.ggt} />}
          </tbody></table>
          <SubTitle title="RFT" />
          <table className="w-full"><tbody>
            {lab.bun        && <Row label="BUN"         value={lab.bun} />}
            {lab.creatinine && <Row label="Creatinine"  value={lab.creatinine} />}
            {lab.sodium     && <Row label="Sodium"      value={lab.sodium} />}
            {lab.potassium  && <Row label="Potassium"   value={lab.potassium} />}
            {lab.uric_acid  && <Row label="Uric Acid"   value={lab.uric_acid} />}
            {lab.chloride   && <Row label="Chloride"    value={lab.chloride} />}
          </tbody></table>
          <SubTitle title="Other Biochem" />
          <table className="w-full"><tbody>
            {lab.tsh          && <Row label="TSH"          value={lab.tsh} />}
            {lab.t4           && <Row label="T4"           value={lab.t4} />}
            {lab.cholesterol  && <Row label="Cholesterol"  value={lab.cholesterol} />}
            {lab.triglycerides && <Row label="Triglycerides" value={lab.triglycerides} />}
          </tbody></table>
        </div>

        <div>
          <SubTitle title="Rapid Ag/Ab Tests" />
          <table className="w-full"><tbody>
            {lab.rapid_cdv && <Row label="CDV (Ag/Ab)" value={lab.rapid_cdv} />}
            {lab.rapid_cpv && <Row label="CPV (Ag/Ab)" value={lab.rapid_cpv} />}
          </tbody></table>
          <SubTitle title="Blood Parasite Exam" />
          <table className="w-full"><tbody>
            {lab.blood_babesiosis     && <Row label="Babesiosis"      value={lab.blood_babesiosis} />}
            {lab.blood_ehrlichiosis   && <Row label="Ehrlichiosis"    value={lab.blood_ehrlichiosis} />}
            {lab.blood_trypanosomiasis && <Row label="Trypanosomiasis" value={lab.blood_trypanosomiasis} />}
          </tbody></table>
          <SubTitle title="Progesterone Analyzer" />
          <table className="w-full"><tbody>
            {lab.cpv_ab       && <Row label="CPV (Ab)"      value={lab.cpv_ab} />}
            {lab.cprogesterone && <Row label="cProgesterone" value={lab.cprogesterone} />}
            {lab.tsh_rapid    && <Row label="TSH"           value={lab.tsh_rapid} />}
            {lab.nt_pro_bnp   && <Row label="NT pro BNP"   value={lab.nt_pro_bnp} />}
            {lab.cpl_20       && <Row label="cPL 2.0"       value={lab.cpl_20} />}
            {lab.canine_t4    && <Row label="Canine T4"     value={lab.canine_t4} />}
            {lab.cdv_ag       && <Row label="CDV Ag"        value={lab.cdv_ag} />}
            {lab.cav_ab       && <Row label="CAV Ab"        value={lab.cav_ab} />}
            {lab.ccortisol    && <Row label="cCortisol"     value={lab.ccortisol} />}
          </tbody></table>
        </div>
      </div>

      {/* Urine / Skin / Fecal */}
      <div className="grid grid-cols-3 gap-3 text-xs mb-2">
        <div>
          <SubTitle title="Urine Exam — Physical" />
          <table className="w-full"><tbody>
            {lab.urine_color            && <Row label="Color"            value={lab.urine_color} />}
            {lab.urine_clarity          && <Row label="Clarity"          value={lab.urine_clarity} />}
            {lab.urine_odor             && <Row label="Odor"             value={lab.urine_odor} />}
            {lab.urine_volume           && <Row label="Volume"           value={lab.urine_volume} />}
            {lab.urine_specific_gravity && <Row label="Specific Gravity" value={lab.urine_specific_gravity} />}
          </tbody></table>
          <SubTitle title="Chemical" />
          <table className="w-full"><tbody>
            {lab.urine_ph             && <Row label="pH"           value={lab.urine_ph} />}
            {lab.urine_protein        && <Row label="Protein"      value={lab.urine_protein} />}
            {lab.urine_glucose        && <Row label="Glucose"      value={lab.urine_glucose} />}
            {lab.urine_ketones        && <Row label="Ketones"      value={lab.urine_ketones} />}
            {lab.urine_blood          && <Row label="Blood"        value={lab.urine_blood} />}
            {lab.urine_bilirubin_chem && <Row label="Bilirubin"   value={lab.urine_bilirubin_chem} />}
            {lab.urine_urobilinogen   && <Row label="Urobilinogen" value={lab.urine_urobilinogen} />}
            {lab.urine_nitrites       && <Row label="Nitrites"     value={lab.urine_nitrites} />}
          </tbody></table>
          <SubTitle title="Microscopic" />
          <table className="w-full"><tbody>
            {lab.urine_cast     && <Row label="Cast"     value={lab.urine_cast} />}
            {lab.urine_crystals && <Row label="Crystals" value={lab.urine_crystals} />}
          </tbody></table>
        </div>

        <div>
          <SubTitle title="Fecal Exam — Macroscopic" />
          <table className="w-full"><tbody>
            {lab.fecal_consistency && <Row label="Consistency" value={lab.fecal_consistency} />}
            {lab.fecal_color       && <Row label="Color"       value={lab.fecal_color} />}
            {lab.fecal_odor        && <Row label="Odor"        value={lab.fecal_odor} />}
            {lab.fecal_worms       && <Row label="Worms"       value={lab.fecal_worms} />}
          </tbody></table>
          <SubTitle title="Microscopic" />
          <table className="w-full"><tbody>
            {lab.fecal_direct_smear  && <Row label="Direct Smear"  value={lab.fecal_direct_smear} />}
            {lab.fecal_sedimentation && <Row label="Sedimentation" value={lab.fecal_sedimentation} />}
            {lab.fecal_parasites     && <Row label="Parasites"     value={lab.fecal_parasites} />}
          </tbody></table>
        </div>

        <div>
          <SubTitle title="Skin Exam" />
          <table className="w-full"><tbody>
            {lab.skin_infection   && <Row label="Infection Type"  value={lab.skin_infection} />}
            {lab.skin_microscopic && <Row label="Microscopic"     value={lab.skin_microscopic} />}
            {lab.skin_uv          && <Row label="UV Light"        value={lab.skin_uv} />}
          </tbody></table>
          <SubTitle title="Otoscopy" />
          <table className="w-full"><tbody>
            {lab.otoscopy && <Row label="Finding" value={lab.otoscopy} />}
          </tbody></table>
          <SubTitle title="Ophthalmoscopy" />
          <table className="w-full"><tbody>
            {lab.ophthalmoscopy && <Row label="Finding" value={lab.ophthalmoscopy} />}
          </tbody></table>
        </div>
      </div>

      {/* Therio Lab */}
      <SectionTitle num="7" title="Therio Lab" />
      <div className="grid grid-cols-3 gap-3 text-xs mb-2">
        <div>
          <SubTitle title="Semen Evaluation" />
          <table className="w-full"><tbody>
            {th.semen_volume       && <Row label="Volume (2nd Frac.)" value={th.semen_volume} />}
            {th.semen_color        && <Row label="Color"              value={th.semen_color} />}
            {th.semen_ph           && <Row label="pH"                 value={th.semen_ph} />}
            {th.sperm_motility     && <Row label="Motility"           value={th.sperm_motility} />}
            {th.sperm_concentration && <Row label="Concentration"    value={th.sperm_concentration} />}
            {th.sperm_morphology   && <Row label="Morphology"        value={th.sperm_morphology} />}
          </tbody></table>
        </div>
        <div>
          <SubTitle title="Vaginal Cytology" />
          <table className="w-full"><tbody>
            {th.vaginal_cytology && <Row label="Cytology Stage" value={th.vaginal_cytology} />}
          </tbody></table>
        </div>
        <div>
          <SubTitle title="Artificial Insemination (AI)" />
          <table className="w-full"><tbody>
            {th.ai_stud   && <Row label="Stud"       value={th.ai_stud} />}
            {th.ai_female && <Row label="Female Dog" value={th.ai_female} />}
            {th.ai_date   && <Row label="AI Date"    value={formatDate(th.ai_date)} />}
            {th.ai_result && <Row label="Result"     value={th.ai_result} />}
          </tbody></table>
        </div>
      </div>

      {/* Ultrasound & X-Ray */}
      <div className="grid grid-cols-2 gap-4 mb-2">
        <div>
          <SectionTitle num="8" title="Ultrasound" />
          <table className="w-full text-xs"><tbody>
            <Row label="Reproductive" value={us.reproductive} />
            {us.reproductive === "Pregnant" && us.pregnancy_mating_date && (
              <Row label="Mating Date" value={formatDate(us.pregnancy_mating_date)} />
            )}
            {us.reproductive === "Pregnant" && us.pregnancy_days && (
              <Row label="Days Pregnant" value={`${us.pregnancy_days} / 63 days`} />
            )}
            <Row label="Liver"  value={us.liver} />
            <Row label="Kidney" value={us.kidney} />
            <Row label="Spleen" value={us.spleen} />
            <Row label="GIT"            value={us.git} />
            <Row label="Urinary Bladder" value={us.urinary_bladder} />
            {us.reproductive_notes && <Row label="Repro Notes" value={us.reproductive_notes} />}
            {us.notes && <Row label="Notes" value={us.notes} />}
          </tbody></table>
        </div>
        <div>
          <SectionTitle num="9" title="X-Ray" />
          <table className="w-full text-xs"><tbody>
            <Row label="Skull"     value={dog.xray.skull} />
            <Row label="Neck"      value={dog.xray.neck} />
            <Row label="Vertebrae" value={dog.xray.vertebrae} />
            <Row label="Forelimbs" value={dog.xray.forelimbs} />
            <Row label="Hindlimbs" value={dog.xray.hindlimbs} />
            {dog.xray.notes && <Row label="Notes" value={dog.xray.notes} />}
          </tbody></table>
        </div>
      </div>

      {/* Treatment */}
      <SectionTitle num="10" title="Treatment & Medications" />
      <table className="w-full text-xs border-collapse border border-gray-300 mb-2">
        <thead className="bg-gray-100">
          <tr>
            <th className="border border-gray-300 p-1 text-left">Medicine</th>
            <th className="border border-gray-300 p-1 text-left">PVMS</th>
            <th className="border border-gray-300 p-1 text-left">Dose</th>
            <th className="border border-gray-300 p-1 text-left">Route</th>
            <th className="border border-gray-300 p-1 text-left">Freq / Duration</th>
          </tr>
        </thead>
        <tbody>
          {dog.treatment.medications.map((med, i) => (
            <tr key={i}>
              <td className="border border-gray-300 p-1">{med.customName || med.name}</td>
              <td className="border border-gray-300 p-1">{med.pvmsNumber}</td>
              <td className="border border-gray-300 p-1">{med.dose}</td>
              <td className="border border-gray-300 p-1">{med.route}</td>
              <td className="border border-gray-300 p-1">{med.frequency} × {med.duration}</td>
            </tr>
          ))}
          {dog.treatment.medications.length === 0 && (
            <tr><td colSpan={5} className="border border-gray-300 p-1 text-center text-gray-400">No medications prescribed</td></tr>
          )}
        </tbody>
      </table>
      {dog.treatment.procedures && (
        <p className="text-xs mb-2"><span className="font-semibold">Procedures:</span> {dog.treatment.procedures}</p>
      )}

      {/* Summary */}
      <div className="border-2 border-black p-3 mb-4">
        <SectionTitle num="11" title="Final Summary" />
        <div className="grid grid-cols-2 gap-2 text-xs mb-2">
          <div><span className="font-semibold">Diagnosis:</span> {dog.summary.diagnosis || "Pending"}</div>
          <div><span className="font-semibold">Prognosis:</span> {dog.summary.prognosis || "Pending"}</div>
          <div><span className="font-semibold">Follow-up:</span> {dog.summary.followUpDate ? formatDate(dog.summary.followUpDate) : "None"}</div>
          <div><span className="font-semibold">Treating Vet:</span> {dog.summary.treatingVet || "Unassigned"}</div>
        </div>
        {dog.summary.remarks && <p className="text-xs italic">{dog.summary.remarks}</p>}
      </div>

      {/* Footer */}
      <div className="pt-4 border-t border-gray-300 flex justify-between text-xs text-gray-500">
        <div>
          <p>Generated: {new Date().toLocaleString()}</p>
          <p>Record ID: {dog.id}</p>
        </div>
        <div className="text-center">
          <div className="w-48 border-b border-black mb-1 mt-6"></div>
          <p>Authorized Signature</p>
        </div>
      </div>
    </div>
  );
}
