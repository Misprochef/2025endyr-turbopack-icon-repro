"use client";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

export function ThemeScript() {
  return (
    <script
      id="theme-init"
      dangerouslySetInnerHTML={{
        __html: "document.documentElement.dataset.theme = 'system';",
      }}
    />
  );
}
