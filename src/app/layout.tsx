"use client";

import { MuiThemeProvider } from "@/ui/mui/providers/MuiThemeProvider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { OverlayProvider } from "overlay-kit";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/mui/monarch/theme.css";
import "./globals.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { NuqsAdapter } from "nuqs/adapters/next/app";

const pretendard = localFont({
  src: "./fonts/pretendard/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

export const queryClient = new QueryClient();

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ko"
      className={`${pretendard.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <MuiThemeProvider>
            <ThemeProvider attribute="class">
              <QueryClientProvider client={queryClient}>
                <OverlayProvider>
                  <NuqsAdapter>{children}</NuqsAdapter>
                </OverlayProvider>
              </QueryClientProvider>
            </ThemeProvider>
          </MuiThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
