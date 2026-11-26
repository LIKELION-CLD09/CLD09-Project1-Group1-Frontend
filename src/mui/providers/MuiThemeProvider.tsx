"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

const muiTheme = createTheme({
  typography: {
    fontFamily: "var(--font-pretendard)",
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 12,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 600,
          borderRadius: 12,
        },
        sizeLarge: {
          height: 52,
          minHeight: 52,
          fontSize: 16,
          fontWeight: 700,
        },
      },
    },
  },
});

type MuiThemeProviderProps = {
  children: ReactNode;
};

export const MuiThemeProvider = ({ children }: MuiThemeProviderProps) => (
  <ThemeProvider theme={muiTheme}>{children}</ThemeProvider>
);
