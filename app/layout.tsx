import "./globals.css";
import { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "PVC Dumbbell 15-Min Full Body Workout",
  description: "A no-nonsense 15 minute full body workout plan using only 5 kg PVC dumbbells."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
