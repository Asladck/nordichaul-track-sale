import type { Metadata } from "next";
import AboutClient from "./AboutClient";

export const metadata: Metadata = {
  title: "About NordicHaul — Our Story, Values & Vision",
};

export default function AboutPage() {
  return <AboutClient />;
}
