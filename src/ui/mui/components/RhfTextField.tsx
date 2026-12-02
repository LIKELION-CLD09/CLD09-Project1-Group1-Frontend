"use client";

import type { ChangeEvent } from "react";

import { TextField, type TextFieldProps } from "@mui/material";
import {
  Controller,
  type Control,
  type FieldPath,
  type FieldValues,
  useFormContext,
} from "react-hook-form";

export type RhfTextFieldProps<TFieldValues extends FieldValues> =
  TextFieldProps & {
    name: FieldPath<TFieldValues>;
    control?: Control<TFieldValues>;
    valueAsNumber?: boolean;
  };

export const RhfTextField = <TFieldValues extends FieldValues>({
  name,
  control: controlProp,
  valueAsNumber,
  ...textFieldProps
}: RhfTextFieldProps<TFieldValues>) => {
  const context = useFormContext<TFieldValues>();
  const control = controlProp ?? context?.control;

  if (!control) {
    throw new Error(
      "RhfTextField: `control` prop 또는 FormProvider 하위에서 사용해야 함",
    );
  }

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const value = valueAsNumber ? +field.value : field.value;
        const onChange = valueAsNumber
          ? (event: ChangeEvent<HTMLInputElement>) => {
              const next = event.target.value;
              field.onChange(+next);
            }
          : field.onChange;

        return (
          <TextField
            {...textFieldProps}
            {...field}
            value={value}
            onChange={onChange}
            error={!!fieldState.error}
            helperText={fieldState.error?.message ?? textFieldProps.helperText}
          />
        );
      }}
    />
  );
};
