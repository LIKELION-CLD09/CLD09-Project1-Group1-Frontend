"use client";

import { useState } from "react";

import { Visibility, VisibilityOff } from "@mui/icons-material";
import {
  IconButton,
  InputAdornment,
  TextField,
  TextFieldProps,
} from "@mui/material";

export const PasswordTextField = (props: TextFieldProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <TextField
      type={showPassword ? "text" : "password"}
      slotProps={{
        input: {
          ...(props.slotProps?.input ?? {}),
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                type="button"
                aria-label="비밀번호 표시"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Visibility /> : <VisibilityOff />}
              </IconButton>
            </InputAdornment>
          ),
        },
      }}
      {...props}
    />
  );
};
