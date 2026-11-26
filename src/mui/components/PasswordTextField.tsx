import { Visibility } from "@mui/icons-material";
import {
  IconButton,
  InputAdornment,
  TextField,
  type TextFieldProps,
} from "@mui/material";

export type PasswordTextFieldProps = Omit<TextFieldProps, "type"> & {
  slotProps?: TextFieldProps["slotProps"] & {
    input?: {
      endAdornment?: React.ReactNode;
    };
  };
};

export const PasswordTextField = ({
  slotProps,
  ...rest
}: PasswordTextFieldProps) => {
  const mergedSlotProps = {
    input: {
      ...slotProps?.input,
      endAdornment: (
        <InputAdornment position="end">
          <IconButton type="button" aria-label="비밀번호 표시">
            <Visibility />
          </IconButton>
        </InputAdornment>
      ),
    },
  };

  return <TextField type="password" slotProps={mergedSlotProps} {...rest} />;
};
