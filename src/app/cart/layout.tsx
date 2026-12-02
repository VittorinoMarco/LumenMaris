import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Carrello",
  description: "Carrello Lumen Maris. I profumi all'acqua di mare Saracenum e Thalasi.",
  robots: { index: false, follow: false },
};

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
