const {
  Typography,
  styled,
  FormControlLabel,
  FormControl,
  FormLabel,
  RadioGroup,
  Radio,
  useTheme,
} = require("@mui/material");
const { offWhite, darkBlue } = require("../BlueLine/components/Colors");
const { Fragment, useState } = require("react");

export default function FormRadioButtons(props) {
  const { handleChange, label, options, row = false } = props;
  const [value, setValue] = useState(options[0].value);
  const labelId = label.toLowerCase().replace(/\s+/g, "-");
  const theme = useTheme();
  // Convert options object to array if needed
  const optionsArray = Array.isArray(options)
    ? options
    : Object.entries(options).map(([value, label]) => ({ value, label }));

  return (
    <Fragment>
      <FormControl>
        <FormLabel id={`${labelId}-label`}>{label}</FormLabel>
        <RadioGroup
          row={row}
          aria-labelledby={`${labelId}-label`}
          name={labelId}
          value={value}
          onChange={(e) => {
            setValue(e.target.value);
            handleChange(e);
          }}
        >
          {optionsArray.map((option) => (
            <StyledFormControlLabel
              key={option.value}
              checked={value === option.value}
              value={option.value}
              disabled={option.disabled || false}
              sx={{
                mr: 0,
              }}
              control={
                <Radio
                  disableFocusRipple
                  disableRipple
                  sx={{
                    "&.Mui-checked": {
                      color: theme.palette.secondary.main,
                    },
                  }}
                  name={label}
                />
              }
              label={
                <Typography fontWeight={500} fontFamily={"poppins"}>
                  {option.label}
                </Typography>
              }
            />
          ))}
        </RadioGroup>
      </FormControl>
    </Fragment>
  );
}
const StyledFormControlLabel = styled((props) => (
  <FormControlLabel {...props} />
))(({ theme }) => ({
  borderRadius: "4px",
  paddingRight: "16px",
  marginLeft: 0,
  // border:`solid 2px ${blue}`,
  backgroundColor: offWhite,
  color: darkBlue,
  ".Mui-checked": {
    //color: theme.palette.secondary.main,
  },
  ":focus-within": {
    // backgroundColor:blue,
    // color:offWhite,
    //outline: `solid 2px ${theme.palette.secondary.main}`,
  },
  variants: [
    {
      props: { checked: true },

      style: {
        color: theme.palette.primary.main,
      },
    },
  ],
}));
