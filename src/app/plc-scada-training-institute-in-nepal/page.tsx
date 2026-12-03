import React from "react";
import { Metadata } from "next";
import PLCScadaTrainingInstituteInNepal from "@/components/Regions/Nepal/PLCScadaTrainingInstituteInNepal";

export const metadata: Metadata = {
  robots:
    "follow, index, max-snippet:-1, max-video-preview:-1, max-image-preview:large",
  title:
    "Best PLC SCADA Training in Nepal | PLC SCADA Training Institute in Nepal",
  description:
    "Best PLC SCADA training in Nepal provided by DIAC. PLC SCADA and HMI Training Courses & Classes in Nepal deliver by DIAC Industrial and Corporate trainers with Real time Projects",
  keywords: [
    "best plc scada training in Nepal",
    "plc scada training institute in Nepal",
    "plc scada training in Nepal",
    "plc scada training, plc scada courses",
    "plc scada classes in Nepal",
    "plc scada training institutes in Nepal",
    "best plc scada training center in Nepal",
    "plc scada training in Nepal",
    "PLC SCADA Institute Near me",
    "PLC SCADA Training Near me",
  ],
  alternates: {
    canonical: "https://www.diac.co.in/plc-scada-training-institute-in-nepal",
  },
  openGraph: {
    locale: "en_NP",
    type: "website",
    title:
      "Best PLC SCADA Training in Nepal  | PLC SCADA Training Institute in Nepal",
    description:
      "Best PLC SCADA training in Nepal  provided by DIAC. PLC SCADA Training Courses & Classes in Nepal deliver by DIAC Industrial and Corporate trainers with Real time Projects",
    url: "https://www.diac.co.in/plc-scada-training-institute-in-nepal",
    siteName: "Industrial Automation and Robotics Training Institute",
  },
  twitter: {
    card: "summary_large_image",
    site: "@diactraining",
    title:
      "Best PLC SCADA Training in Nepal  | PLC SCADA Training Institute in Nepal ",
    description:
      "Best PLC SCADA training in Nepal  provided by DIAC. PLC SCADA Training Courses & Classes in Nepal deliver by DIAC Industrial and Corporate trainers with Real time Projects ",
  },
};

const page = () => {
  return (
    <div>
      <PLCScadaTrainingInstituteInNepal />
    </div>
  );
};

export default page;
