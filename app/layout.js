import "@fontsource/nunito/500.css";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "./globals.css";

export const metadata = {
  title: "English Quest · Unit 13",
  description:
    "Jogo para estudar inglês: bases (frases, substantivos, adjetivos, presente e passado) e preparação para o Exame da Unit 13.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt">
      <body>{children}</body>
    </html>
  );
}
