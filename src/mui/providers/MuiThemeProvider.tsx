"use client";

import { createTheme, ThemeProvider } from "@mui/material/styles";
import type { ReactNode } from "react";

// primary color = #F4C95D
// secondary color = #718B69

const muiTheme = createTheme({
  cssVariables: true,
  typography: {
    fontFamily: "var(--font-pretendard)",
  },
  palette: {
    primary: {
      main: "rgba(113, 139, 105, 0.7)",
    },
    secondary: {
      main: "rgba(244, 201, 93, 0.7)",
    },
    divider: "#e2e8f0",
  },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 12,
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: theme.palette.divider,
          },
          "&:hover:not(.Mui-disabled):not(.Mui-error) .MuiOutlinedInput-notchedOutline":
            {
              borderColor: theme.palette.primary.main,
            },
        }),
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontWeight: 600,
        },
        contained: {
          boxShadow:
            "0px 3px 1px -2px rgba(0, 0, 0, 0.14), 0px 2px 2px 0px rgba(0, 0, 0, 0.098), 0px 1px 5px 0px rgba(0, 0, 0, 0.084)",
          "&:hover": {
            boxShadow:
              "0px 2px 4px -1px rgba(0, 0, 0, 0.14), 0px 4px 5px 0px rgba(0, 0, 0, 0.098), 0px 1px 10px 0px rgba(0, 0, 0, 0.084)",
          },
          "&:active": {
            boxShadow:
              "0px 5px 5px -3px rgba(0, 0, 0, 0.14), 0px 8px 10px 1px rgba(0, 0, 0, 0.098), 0px 3px 14px 2px rgba(0, 0, 0, 0.084)",
          },
        },
        sizeSmall: {
          borderRadius: 8,
        },
        sizeLarge: {
          borderRadius: 12,
          height: 52,
          minHeight: 52,
          fontSize: 16,
          fontWeight: 700,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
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
