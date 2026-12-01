import { MuiThemeProvider } from "@/mui/providers/MuiThemeProvider";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { OverlayProvider } from "overlay-kit";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/mui/monarch/theme.css";
import "./globals.css";

const pretendard = localFont({
  src: "./fonts/pretendard/PretendardVariable.woff2",
  display: "swap",
  weight: "45 920",
  variable: "--font-pretendard",
});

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
              <OverlayProvider>{children}</OverlayProvider>
            </ThemeProvider>
          </MuiThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
