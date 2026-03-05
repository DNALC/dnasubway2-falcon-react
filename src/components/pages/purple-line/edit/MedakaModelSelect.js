import React, { useMemo } from "react";
import { Autocomplete, TextField } from "@mui/material";

const rawModels = ['r103_fast_g507', 'r103_fast_snp_g507', 'r103_fast_variant_g507', 'r103_hac_g507', 'r103_hac_snp_g507', 'r103_hac_variant_g507', 'r103_sup_g507', 'r103_sup_snp_g507', 'r103_sup_variant_g507', 'r1041_e82_260bps_fast_g632', 'r1041_e82_260bps_fast_variant_g632', 'r1041_e82_260bps_hac_g632', 'r1041_e82_260bps_hac_v4.0.0', 'r1041_e82_260bps_hac_v4.1.0', 'r1041_e82_260bps_hac_variant_g632', 'r1041_e82_260bps_hac_variant_v4.1.0', 'r1041_e82_260bps_joint_apk_ulk_v5.0.0', 'r1041_e82_260bps_sup_g632', 'r1041_e82_260bps_sup_v4.0.0', 'r1041_e82_260bps_sup_v4.1.0', 'r1041_e82_260bps_sup_variant_g632', 'r1041_e82_260bps_sup_variant_v4.1.0', 'r1041_e82_400bps_bacterial_methylation', 'r1041_e82_400bps_fast_g615', 'r1041_e82_400bps_fast_g632', 'r1041_e82_400bps_fast_variant_g615', 'r1041_e82_400bps_fast_variant_g632', 'r1041_e82_400bps_hac_g615', 'r1041_e82_400bps_hac_g632', 'r1041_e82_400bps_hac_v4.0.0', 'r1041_e82_400bps_hac_v4.1.0', 'r1041_e82_400bps_hac_v4.2.0', 'r1041_e82_400bps_hac_v4.3.0', 'r1041_e82_400bps_hac_v5.0.0', 'r1041_e82_400bps_hac_v5.0.0_rl_lstm384_dwells', 'r1041_e82_400bps_hac_v5.0.0_rl_lstm384_no_dwells', 'r1041_e82_400bps_hac_v5.2.0', 'r1041_e82_400bps_hac_v5.2.0_rl_lstm384_dwells', 'r1041_e82_400bps_hac_v5.2.0_rl_lstm384_no_dwells', 'r1041_e82_400bps_hac_variant_g615', 'r1041_e82_400bps_hac_variant_g632', 'r1041_e82_400bps_hac_variant_v4.1.0', 'r1041_e82_400bps_hac_variant_v4.2.0', 'r1041_e82_400bps_hac_variant_v4.3.0', 'r1041_e82_400bps_hac_variant_v5.0.0', 'r1041_e82_400bps_sup_g615', 'r1041_e82_400bps_sup_v4.0.0', 'r1041_e82_400bps_sup_v4.1.0', 'r1041_e82_400bps_sup_v4.2.0', 'r1041_e82_400bps_sup_v4.3.0', 'r1041_e82_400bps_sup_v5.0.0', 'r1041_e82_400bps_sup_v5.0.0_rl_lstm384_dwells', 'r1041_e82_400bps_sup_v5.0.0_rl_lstm384_no_dwells', 'r1041_e82_400bps_sup_v5.2.0', 'r1041_e82_400bps_sup_v5.2.0_rl_lstm384_dwells', 'r1041_e82_400bps_sup_v5.2.0_rl_lstm384_no_dwells', 'r1041_e82_400bps_sup_variant_g615', 'r1041_e82_400bps_sup_variant_v4.1.0', 'r1041_e82_400bps_sup_variant_v4.2.0', 'r1041_e82_400bps_sup_variant_v4.3.0', 'r1041_e82_400bps_sup_variant_v5.0.0', 'r104_e81_fast_g5015', 'r104_e81_fast_variant_g5015', 'r104_e81_hac_g5015', 'r104_e81_hac_variant_g5015', 'r104_e81_sup_g5015', 'r104_e81_sup_g610', 'r104_e81_sup_variant_g610', 'r941_e81_fast_g514', 'r941_e81_fast_variant_g514', 'r941_e81_hac_g514', 'r941_e81_hac_variant_g514', 'r941_e81_sup_g514', 'r941_e81_sup_variant_g514', 'r941_min_fast_g507', 'r941_min_fast_snp_g507', 'r941_min_fast_variant_g507', 'r941_min_hac_g507', 'r941_min_hac_snp_g507', 'r941_min_hac_variant_g507', 'r941_min_sup_g507', 'r941_min_sup_snp_g507', 'r941_min_sup_variant_g507', 'r941_prom_fast_g507', 'r941_prom_fast_snp_g507', 'r941_prom_fast_variant_g507', 'r941_prom_hac_g507', 'r941_prom_hac_snp_g507', 'r941_prom_hac_variant_g507', 'r941_prom_sup_g507', 'r941_prom_sup_snp_g507', 'r941_prom_sup_variant_g507', 'r941_sup_plant_g610', 'r941_sup_plant_variant_g610']

console.log(rawModels.length);

function formatModelName(model) {
  let label = model;

  // Pore version
  label = label.replace(/^r1041/, "R10.4.1");
  label = label.replace(/^r104/, "R10.4");
  label = label.replace(/^r103/, "R10.3");
  label = label.replace(/^r941/, "R9.4.1");

  // Motor enzyme
  label = label.replace("_e82", " · E8.2");
  label = label.replace("_e81", " · E8.1");

  // Speed
  label = label.replace("_400bps", " · 400bps");
  label = label.replace("_260bps", " · 260bps");

  // Accuracy
  label = label.replace("_fast", " · FAST");
  label = label.replace("_hac", " · HAC");
  label = label.replace("_sup", " · SUP");

  // Type
  label = label.replace("_variant", " (Variant)");
  label = label.replace("_snp", " (SNP)");

  // Version
  label = label.replace(/_v(\d+\.\d+\.\d+)/, " · v$1");

  // RL / dwells
  label = label.replace("_rl_lstm384_dwells", " (RL + Dwells)");
  label = label.replace("_rl_lstm384_no_dwells", " (RL no Dwells)");

  return label;
}

export default function MedakaModelSelect({ value, onChange }) {
  const options = useMemo(() => {
    return rawModels.map((model) => ({
      value: model,
      label: formatModelName(model),
    }));
  }, []);

  return (
    <Autocomplete
      groupBy={(option) => option.label.split(" · ")[0]}
      options={options}
      getOptionLabel={(option) => option.label}
      isOptionEqualToValue={(option, val) => option.value === val.value}
      value={options.find((opt) => opt.value === value) || null}
      onChange={(e, newValue) => onChange(newValue?.value || null)}
      renderInput={(params) => (
        <TextField
          {...params}
          label="Medaka Model"
          variant="outlined"
        />
      )}
      fullWidth
    />
  );
}
