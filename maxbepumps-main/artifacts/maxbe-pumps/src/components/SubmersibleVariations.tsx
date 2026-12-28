import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type SubmersibleProduct = {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  imageAlt?: string;
  stageColumnLabel: "PUMP STAGE" | "STAGE";
  columns?: string[];
  rows: string[][];
  performanceTables?: {
    title: string;
    columns: string[];
    rows: string[][];
  }[];
};

type SubmersibleCategory = {
  id: "v4" | "v5" | "v6";
  badge: string;
  title: string;
  description: string;
  products: SubmersibleProduct[];
  emptyMessage?: string;
};

export type SubmersibleVariationFilter =
  | "all"
  | "v4-single-phase"
  | "v4-three-phase"
  | "v6-radial-flow"
  | "v6-mixed-flow"
  | "v5-three-phase-high-head"
  | "v5-three-phase-low-head";

const v4Products: SubmersibleProduct[] = [
  {
    id: "v4-single-low",
    title: '4" Borewell Submersible Pumpset — Single Phase (Low Head) Heavy Type',
    subtitle:
      "SUITABLE 200 to 230 VOLTAGE SINGLE PHASE (LOW HEAD) (WITHOUT PANEL BOARD)",
    image: "/images/submersible/v4-borewell.png",
    imageAlt: 'MAXBEE 4" Borewell Submersible Pumpset (Single Phase Low Head)',
    stageColumnLabel: "PUMP STAGE",
    columns: [
      "SL.NO",
      "MODEL",
      "PUMP TYPE",
      "KW",
      "HP",
      "PUMP STAGE",
      "PHASE",
      "DELIVERY SIZE",
    ],
    rows: [
      ["1", "MXR4S", "M2", "0.75", "1", "12", "1", '1.25"'],
      ["2", "MXR4S", "M2", "0.75", "1", "15", "1", '1.25"'],
      ["3", "MXR4S", "M2", "1.1", "1.5", "20", "1", '1.25"'],
      ["4", "MXR4S", "M2", "1.1", "1.5", "25", "1", '1.25"'],
      ["5", "MXR4S", "M2", "1.5", "2", "25", "1", '1.25"'],
      ["6", "MXR4S", "M2", "1.5", "2", "30", "1", '1.25"'],
      ["7", "MXR4S", "M4", "0.75", "1", "10", "1", '1.25"'],
      ["8", "MXR4S", "M4", "1.1", "1.5", "15", "1", '1.25"'],
      ["9", "MXR4S", "M4", "1.5", "2", "20", "1", '1.25"'],
      ["10", "MXR4S", "M4", "2.2", "3", "30", "1", '1.25"'],
      ["11", "MXR4S", "M5", "1.5", "2", "15", "1", '1.5"'],
      ["12", "MXR4S", "M7", "1.5", "2", "10", "1", '1.5"'],
      ["13", "MXR4S", "J17", "2.2", "3", "20", "1", '1.5"'],
      ["14", "MXR4S", "J17", "2.2", "3", "25", "1", '1.5"'],
      ["15", "MXR4S", "J19", "2.2", "3", "15", "1", '1.5"'],
    ],
    performanceTables: [
      {
        title: "M2 Pump Performance",
        columns: [
          "S.No",
          "0.5 LPS",
          "0.7 LPS",
          "0.8 LPS",
          "0.9 LPS",
          "1 LPS",
          "1.1 LPS",
          "1.2 LPS",
        ],
        rows: [
          ["1", "70", "60", "48", "40", "30", "20", "10"],
          ["2", "88", "75", "60", "50", "38", "25", "13"],
          ["3", "117", "100", "82", "67", "50", "33", "17"],
          ["4", "146", "125", "103", "83", "63", "42", "21"],
          ["5", "140", "125", "103", "83", "63", "42", "21"],
          ["6", "175", "150", "123", "100", "75", "50", "25"],
        ],
      },
      {
        title: "M4 Pump Performance",
        columns: [
          "S.No",
          "0.3 LPS",
          "0.6 LPS",
          "0.8 LPS",
          "1 LPS",
          "1.3 LPS",
          "1.4 LPS",
          "1.8 LPS",
        ],
        rows: [
          ["7", "55", "50", "45", "40", "35", "30", "25"],
          ["8", "83", "75", "68", "60", "53", "45", "38"],
          ["9", "110", "100", "90", "80", "70", "60", "50"],
          ["10", "165", "150", "135", "120", "105", "90", "75"],
        ],
      },
      {
        title: "M5 Pump Performance",
        columns: [
          "S.No",
          "1.2 LPS",
          "1.5 LPS",
          "1.8 LPS",
          "2.0 LPS",
          "2.1 LPS",
          "2.8 LPS",
          "3.4 LPS",
        ],
        rows: [["11", "78", "72", "66", "60", "54", "42", "30"]],
      },
      {
        title: "M7 Pump Performance",
        columns: [
          "S.No",
          "1.3 LPS",
          "1.4 LPS",
          "1.5 LPS",
          "1.6 LPS",
          "1.7 LPS",
          "1.8 LPS",
          "1.9 LPS",
        ],
        rows: [["12", "65", "60", "55", "50", "45", "40", "35"]],
      },
      {
        title: "J17 Pump Performance",
        columns: [
          "S.No",
          "1.1 LPS",
          "1.3 LPS",
          "1.6 LPS",
          "1.8 LPS",
          "2.0 LPS",
          "2.3 LPS",
          "2.6 LPS",
        ],
        rows: [
          ["13", "104", "96", "88", "80", "72", "56", "40"],
          ["14", "130", "120", "110", "100", "90", "70", "50"],
        ],
      },
      {
        title: "J19 Pump Performance",
        columns: [
          "S.No",
          "1.3 LPS",
          "1.4 LPS",
          "1.5 LPS",
          "1.6 LPS",
          "1.7 LPS",
          "1.8 LPS",
          "1.9 LPS",
        ],
        rows: [["15", "98", "90", "83", "75", "68", "60", "53"]],
      },
    ],
  },
  {
    id: "v4-single-high",
    title: '4" Borewell Submersible Pumpset — Single Phase (High Head) Heavy Type',
    subtitle: "Suitable 200 to 230 Voltage · High Head Without Panel Board",
    image: "/images/submersible/v4-borewell.png",
    imageAlt: 'MAXBEE 4" Borewell Submersible Pumpset (Single Phase High Head)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR4S", "R1", "1.1", "1.5", "20"],
      ["2", "MXR4S", "R1", "1.1", "1.5", "25"],
      ["3", "MXR4S", "R1", "1.5", "2", "25"],
      ["4", "MXR4S", "R1", "1.5", "2", "30"],
      ["5", "MXR4S", "R1", "2.2", "3", "40"],
      ["6", "MXR4S", "R3", "1.5", "2", "20"],
      ["7", "MXR4S", "R3", "2.2", "3", "30"],
    ],
  },
  {
    id: "v4-three-low",
    title: '4" Borewell Submersible Pumpset — Three Phase (Low Head) Heavy Type',
    subtitle: "Suitable 415 Voltage · Without Panel Board",
    image: "/images/submersible/v4-borewell.png",
    imageAlt: 'MAXBEE 4" Borewell Submersible Pumpset (Three Phase Low Head)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR4T", "M2", "0.75", "1", "15"],
      ["2", "MXR4T", "M2", "1.5", "2", "25"],
      ["3", "MXR4T", "M2", "1.5", "2", "30"],
      ["4", "MXR4T", "M4", "0.75", "1", "10"],
      ["5", "MXR4T", "M4", "1.5", "2", "20"],
      ["6", "MXR4T", "M4", "2.2", "3", "30"],
      ["7", "MXR4T", "M4", "3.7", "5", "50"],
      ["8", "MXR4T", "M5", "0.75", "1", "8"],
      ["9", "MXR4T", "M5", "1.5", "2", "15"],
      ["10", "MXR4T", "M7", "0.75", "1", "6"],
      ["11", "MXR4T", "J17", "2.2", "3", "20"],
      ["12", "MXR4T", "J17", "2.2", "3", "25"],
      ["13", "MXR4T", "J17", "3.7", "5", "32"],
      ["14", "MXR4T", "J17", "3.7", "5", "40"],
      ["15", "MXR4T", "J17", "5.5", "7.5", "50"],
      ["16", "MXR4T", "J19", "2.2", "3", "15"],
      ["17", "MXR4T", "J19", "3.7", "5", "25"],
      ["18", "MXR4T", "J19", "5.5", "7.5", "40"],
      ["19", "MXR4T", "H18", "3.7", "5", "14"],
      ["20", "MXR4T", "M1", "0.75", "1", "20"],
    ],
  },
  {
    id: "v4-three-high",
    title: '4" Borewell Submersible Pumpset — Three Phase (High Head) Heavy Type',
    subtitle: "Suitable 415 Voltage · Without Panel Board",
    image: "/images/submersible/v4-borewell.png",
    imageAlt: 'MAXBEE 4" Borewell Submersible Pumpset (Three Phase High Head)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR4T", "R1", "0.75", "1", "15"],
      ["2", "MXR4T", "R1", "1.5", "2", "25"],
      ["3", "MXR4T", "R1", "1.5", "2", "30"],
      ["4", "MXR4T", "R1", "2.2", "3", "40"],
      ["5", "MXR4T", "R1", "3.7", "5", "50"],
      ["6", "MXR4T", "R3", "0.75", "1", "10"],
      ["7", "MXR4T", "R3", "1.5", "2", "20"],
      ["8", "MXR4T", "R3", "2.2", "3", "30"],
      ["9", "MXR4T", "R3", "3.7", "5", "40"],
      ["10", "MXR4T", "R3", "5.5", "7.5", "50"],
      ["11", "MXR4T", "R3", "5.5", "7.5", "60"],
    ],
  },
];

const v6Products: SubmersibleProduct[] = [
  {
    id: "v6-radial-h30",
    title: '6" Borewell Submersible Pumpset — Radial Flow (MXR6 H30)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Radial Flow · 415 Voltage",
    image: "/images/submersible/v6-radial-flow.jpg",
    imageAlt: 'MAXBEE 6" Radial Flow Borewell Submersible Pumpset (MXR6 H30)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR6", "H30", "2.2", "3", "10"],
      ["2", "MXR6", "H30", "3", "4", "12"],
      ["3", "MXR6", "H30", "3.7", "5", "14"],
      ["4", "MXR6", "H30", "3.7", "5", "15"],
      ["5", "MXR6", "H30", "3.7", "5", "16"],
      ["6", "MXR6", "H30", "4.5", "6", "18"],
      ["7", "MXR6", "H30", "4.5", "6", "20"],
      ["8", "MXR6", "H30", "5.5", "7.5", "22"],
      ["9", "MXR6", "H30", "5.5", "7.5", "24"],
      ["10", "MXR6", "H30", "5.5", "7.5", "25"],
      ["11", "MXR6", "H30", "5.5", "7.5", "26"],
      ["12", "MXR6", "H30", "7.5", "10", "28"],
      ["13", "MXR6", "H30", "7.5", "10", "30"],
      ["14", "MXR6", "H30", "7.5", "10", "32"],
      ["15", "MXR6", "H30", "9.3", "12.5", "34"],
      ["16", "MXR6", "H30", "9.3", "12.5", "35"],
      ["17", "MXR6", "H30", "9.3", "12.5", "36"],
      ["18", "MXR6", "H30", "9.3", "12.5", "38"],
      ["19", "MXR6", "H30", "9.3", "12.5", "40"],
      ["20", "MXR6", "H30", "11", "15", "42"],
      ["21", "MXR6", "H30", "11", "15", "45"],
    ],
  },
  {
    id: "v6-radial-h40",
    title: '6" Borewell Submersible Pumpset — Radial Flow (MXR6 H40)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Radial Flow · 415 Voltage",
    image: "/images/submersible/v6-radial-flow.jpg",
    imageAlt: 'MAXBEE 6" Radial Flow Borewell Submersible Pumpset (MXR6 H40)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR6", "H40", "2.2", "3", "8"],
      ["2", "MXR6", "H40", "3", "4", "10"],
      ["3", "MXR6", "H40", "3.7", "5", "12"],
      ["4", "MXR6", "H40", "4.5", "6", "14"],
      ["5", "MXR6", "H40", "4.5", "6", "15"],
      ["6", "MXR6", "H40", "4.5", "6", "16"],
      ["7", "MXR6", "H40", "5.5", "7.5", "18"],
      ["8", "MXR6", "H40", "5.5", "7.5", "20"],
      ["9", "MXR6", "H40", "7.5", "10", "22"],
      ["10", "MXR6", "H40", "7.5", "10", "24"],
      ["11", "MXR6", "H40", "7.5", "10", "25"],
      ["12", "MXR6", "H40", "7.5", "10", "26"],
      ["13", "MXR6", "H40", "9.3", "12.5", "28"],
      ["14", "MXR6", "H40", "9.3", "12.5", "30"],
      ["15", "MXR6", "H40", "9.3", "12.5", "32"],
      ["16", "MXR6", "H40", "11", "15", "34"],
      ["17", "MXR6", "H40", "11", "15", "35"],
      ["18", "MXR6", "H40", "11", "15", "36"],
      ["19", "MXR6", "H40", "13", "17.5", "40"],
      ["20", "MXR6", "H40", "15", "20", "45"],
    ],
  },
  {
    id: "v6-radial-h50",
    title: '6" Borewell Submersible Pumpset — Radial Flow (MXR6 H50)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Radial Flow · 415 Voltage",
    image: "/images/submersible/v6-radial-flow.jpg",
    imageAlt: 'MAXBEE 6" Radial Flow Borewell Submersible Pumpset (MXR6 H50)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR6", "H50", "2.2", "3", "6"],
      ["2", "MXR6", "H50", "3", "4", "8"],
      ["3", "MXR6", "H50", "3.7", "5", "10"],
      ["4", "MXR6", "H50", "4.5", "6", "12"],
      ["5", "MXR6", "H50", "5.5", "7.5", "14"],
      ["6", "MXR6", "H50", "5.5", "7.5", "15"],
      ["7", "MXR6", "H50", "5.5", "7.5", "16"],
      ["8", "MXR6", "H50", "7.5", "10", "18"],
      ["9", "MXR6", "H50", "7.5", "10", "20"],
      ["10", "MXR6", "H50", "9.3", "12.5", "22"],
      ["11", "MXR6", "H50", "9.3", "12.5", "24"],
      ["12", "MXR6", "H50", "9.3", "12.5", "25"],
      ["13", "MXR6", "H50", "9.3", "12.5", "26"],
      ["14", "MXR6", "H50", "11", "15", "28"],
      ["15", "MXR6", "H50", "11", "15", "30"],
      ["16", "MXR6", "H50", "13", "17.5", "32"],
      ["17", "MXR6", "H50", "13", "17.5", "34"],
      ["18", "MXR6", "H50", "13", "17.5", "35"],
      ["19", "MXR6", "H50", "15", "20", "36"],
      ["20", "MXR6", "H50", "15", "20", "38"],
    ],
  },
  {
    id: "v6-radial-h60",
    title: '6" Borewell Submersible Pumpset — Radial Flow (MXR6 H60)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Radial Flow · 415 Voltage",
    image: "/images/submersible/v6-radial-flow.jpg",
    imageAlt: 'MAXBEE 6" Radial Flow Borewell Submersible Pumpset (MXR6 H60)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR6", "H60", "2.2", "3", "5"],
      ["2", "MXR6", "H60", "3", "4", "6"],
      ["3", "MXR6", "H60", "3.7", "5", "8"],
      ["4", "MXR6", "H60", "4.5", "6", "10"],
      ["5", "MXR6", "H60", "5.5", "7.5", "12"],
      ["6", "MXR6", "H60", "7.5", "10", "14"],
      ["7", "MXR6", "H60", "7.5", "10", "16"],
      ["8", "MXR6", "H60", "9.3", "12.5", "18"],
      ["9", "MXR6", "H60", "9.3", "12.5", "20"],
      ["10", "MXR6", "H60", "11", "15", "24"],
      ["11", "MXR6", "H60", "11", "15", "25"],
      ["12", "MXR6", "H60", "11", "15", "26"],
      ["13", "MXR6", "H60", "13", "17.5", "28"],
      ["14", "MXR6", "H60", "13", "17.5", "30"],
      ["15", "MXR6", "H60", "15", "20", "32"],
      ["16", "MXR6", "H60", "15", "20", "34"],
      ["17", "MXR6", "H60", "18.5", "25", "36"],
      ["18", "MXR6", "H60", "18.5", "25", "38"],
      ["19", "MXR6", "H60", "18.5", "25", "40"],
    ],
  },
  {
    id: "v6-radial-h80",
    title: '6" Borewell Submersible Pumpset — Radial Flow (MXR6 H80)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Radial Flow · 415 Voltage",
    image: "/images/submersible/v6-radial-flow.jpg",
    imageAlt: 'MAXBEE 6" Radial Flow Borewell Submersible Pumpset (MXR6 H80)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR6", "H80", "2.2", "3", "4"],
      ["2", "MXR6", "H80", "3", "4", "5"],
      ["3", "MXR6", "H80", "3.7", "5", "6"],
      ["4", "MXR6", "H80", "4.5", "6", "8"],
      ["5", "MXR6", "H80", "5.5", "7.5", "10"],
      ["6", "MXR6", "H80", "7.5", "10", "12"],
      ["7", "MXR6", "H80", "9.3", "12.5", "14"],
      ["8", "MXR6", "H80", "9.3", "12.5", "15"],
      ["9", "MXR6", "H80", "9.3", "12.5", "16"],
      ["10", "MXR6", "H80", "11", "15", "18"],
      ["11", "MXR6", "H80", "11", "15", "20"],
      ["12", "MXR6", "H80", "13", "17.5", "20"],
      ["13", "MXR6", "H80", "13", "17.5", "22"],
      ["14", "MXR6", "H80", "13", "17.5", "24"],
      ["15", "MXR6", "H80", "13", "17.5", "26"],
      ["16", "MXR6", "H80", "15", "20", "24"],
      ["17", "MXR6", "H80", "15", "20", "25"],
      ["18", "MXR6", "H80", "15", "20", "26"],
      ["19", "MXR6", "H80", "18.5", "25", "28"],
      ["20", "MXR6", "H80", "18.5", "25", "30"],
      ["21", "MXR6", "H80", "18.5", "25", "32"],
    ],
  },
  {
    id: "v6-radial-h100",
    title: '6" Borewell Submersible Pumpset — Radial Flow (MXR6 H100)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Radial Flow · 415 Voltage",
    image: "/images/submersible/v6-radial-flow.jpg",
    imageAlt: 'MAXBEE 6" Radial Flow Borewell Submersible Pumpset (MXR6 H100)',
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR6", "H100", "2.2", "3", "3"],
      ["2", "MXR6", "H100", "3", "4", "4"],
      ["3", "MXR6", "H100", "3.7", "5", "5"],
      ["4", "MXR6", "H100", "4.5", "6", "6"],
      ["5", "MXR6", "H100", "5.5", "7.5", "8"],
      ["6", "MXR6", "H100", "7.5", "10", "10"],
      ["7", "MXR6", "H100", "9.3", "12.5", "12"],
      ["8", "MXR6", "H100", "11", "15", "15"],
      ["9", "MXR6", "H100", "13", "17.5", "18"],
      ["10", "MXR6", "H100", "15", "20", "20"],
      ["11", "MXR6", "H100", "18.5", "25", "25"],
    ],
  },
  {
    id: "v6-mixed-262-12",
    title: '6" Borewell Submersible Pumpset — Mixed Flow (MXM6 262/12)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Mixed Flow · 415 Voltage",
    image: "/images/submersible/v6-mixed-flow.jpg",
    imageAlt: 'MAXBEE 6" Mixed Flow Borewell Submersible Pumpset (MXM6 262/12)',
    stageColumnLabel: "STAGE",
    rows: [
      ["1", "MXM6", "262/12", "2.2", "3", "3"],
      ["2", "MXM6", "262/12", "3", "4", "4"],
      ["3", "MXM6", "262/12", "3.7", "5", "5"],
      ["4", "MXM6", "262/12", "4.5", "6", "6"],
      ["5", "MXM6", "262/12", "5.5", "7.5", "7"],
      ["6", "MXM6", "262/12", "5.5", "7.5", "8"],
      ["7", "MXM6", "262/12", "7.5", "10", "10"],
      ["8", "MXM6", "262/12", "9.3", "12.5", "12"],
      ["9", "MXM6", "262/12", "11", "15", "15"],
      ["10", "MXM6", "262/12", "13", "17.5", "18"],
      ["11", "MXM6", "262/12", "15", "20", "20"],
    ],
  },
  {
    id: "v6-mixed-262-14",
    title: '6" Borewell Submersible Pumpset — Mixed Flow (MXM6 262/14)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Mixed Flow · 415 Voltage",
    image: "/images/submersible/v6-mixed-flow.jpg",
    imageAlt: 'MAXBEE 6" Mixed Flow Borewell Submersible Pumpset (MXM6 262/14)',
    stageColumnLabel: "STAGE",
    rows: [
      ["1", "MXM6", "262/14", "2.2", "3", "2"],
      ["2", "MXM6", "262/14", "3", "4", "3"],
      ["3", "MXM6", "262/14", "3.7", "5", "4"],
      ["4", "MXM6", "262/14", "4.5", "6", "5"],
      ["5", "MXM6", "262/14", "5.5", "7.5", "6"],
      ["6", "MXM6", "262/14", "7.5", "10", "8"],
      ["7", "MXM6", "262/14", "9.3", "12.5", "10"],
      ["8", "MXM6", "262/14", "11", "15", "12"],
      ["9", "MXM6", "262/14", "13", "17.5", "15"],
      ["10", "MXM6", "262/14", "15", "20", "18"],
    ],
  },
  {
    id: "v6-mixed-271",
    title: '6" Borewell Submersible Pumpset — Mixed Flow (MXM6 271)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Mixed Flow · 415 Voltage",
    image: "/images/submersible/v6-mixed-flow.jpg",
    imageAlt: 'MAXBEE 6" Mixed Flow Borewell Submersible Pumpset (MXM6 271)',
    stageColumnLabel: "STAGE",
    rows: [
      ["1", "MXM6", "271", "3", "4", "2"],
      ["2", "MXM6", "271", "3.7", "5", "3"],
      ["3", "MXM6", "271", "4.5", "6", "4"],
      ["4", "MXM6", "271", "5.5", "7.5", "5"],
      ["5", "MXM6", "271", "7.5", "10", "6"],
      ["6", "MXM6", "271", "7.5", "10", "7"],
      ["7", "MXM6", "271", "9.3", "12.5", "8"],
      ["8", "MXM6", "271", "11", "15", "10"],
      ["9", "MXM6", "271", "13", "17.5", "12"],
      ["10", "MXM6", "271", "15", "20", "15"],
      ["11", "MXM6", "271", "18.5", "25", "18"],
    ],
  },
  {
    id: "v6-mixed-302",
    title: '6" Borewell Submersible Pumpset — Mixed Flow (MXM6 302)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Mixed Flow · 415 Voltage",
    image: "/images/submersible/v6-mixed-flow.jpg",
    imageAlt: 'MAXBEE 6" Mixed Flow Borewell Submersible Pumpset (MXM6 302)',
    stageColumnLabel: "STAGE",
    rows: [
      ["1", "MXM6", "302", "3.7", "5", "2"],
      ["2", "MXM6", "302", "4.5", "6", "3"],
      ["3", "MXM6", "302", "5.5", "7.5", "4"],
      ["4", "MXM6", "302", "7.5", "10", "5"],
      ["5", "MXM6", "302", "9.3", "12.5", "6"],
      ["6", "MXM6", "302", "11", "15", "8"],
      ["7", "MXM6", "302", "13", "17.5", "10"],
      ["8", "MXM6", "302", "15", "20", "12"],
      ["9", "MXM6", "302", "4.5", "6", "2"],
      ["10", "MXM6", "302", "5.5", "7.5", "3"],
      ["11", "MXM6", "302", "7.5", "10", "4"],
      ["12", "MXM6", "302", "9.3", "12.5", "6"],
      ["13", "MXM6", "302", "11", "15", "7"],
      ["14", "MXM6", "302", "13", "17.5", "8"],
      ["15", "MXM6", "302", "15", "20", "10"],
    ],
  },
  {
    id: "v6-mixed-323",
    title: '6" Borewell Submersible Pumpset — Mixed Flow (MXM6 323)',
    subtitle: "Copper Rotor & Stainless Steel Impeller Mixed Flow · 415 Voltage",
    image: "/images/submersible/v6-mixed-flow.jpg",
    imageAlt: 'MAXBEE 6" Mixed Flow Borewell Submersible Pumpset (MXM6 323)',
    stageColumnLabel: "STAGE",
    rows: [
      ["1", "MXM6", "323", "4.5", "6", "2"],
      ["2", "MXM6", "323", "5.5", "7.5", "3"],
      ["3", "MXM6", "323", "7.5", "10", "4"],
      ["4", "MXM6", "323", "9.3", "12.5", "5"],
      ["5", "MXM6", "323", "11", "15", "6"],
      ["6", "MXM6", "323", "13", "17.5", "7"],
      ["7", "MXM6", "323", "15", "20", "8"],
    ],
  },
];

const v5Products: SubmersibleProduct[] = [
  {
    id: "v5-three-high",
    title: '5" Borewell Submersible Pumpset — Three Phase (High Head) Heavy Type',
    subtitle: "Suitable 415 Voltage · Without Panel Board",
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR5T", "R1", "3.7", "5", "50"],
      ["2", "MXR5T", "R3", "3.7", "5", "40"],
      ["3", "MXR5T", "R3", "5.5", "7.5", "50"],
      ["4", "MXR5T", "R3", "5.5", "7.5", "60"],
    ],
  },
  {
    id: "v5-three-low",
    title: '5" Borewell Submersible Pumpset — Three Phase (Low Head) Heavy Type',
    subtitle: "Suitable 415 Voltage · Without Panel Board",
    stageColumnLabel: "PUMP STAGE",
    rows: [
      ["1", "MXR5T", "J17", "3.7", "5", "32"],
      ["2", "MXR5T", "J17", "3.7", "5", "40"],
      ["3", "MXR5T", "J17", "5.5", "7.5", "50"],
      ["4", "MXR5T", "J17", "5.5", "7.5", "60"],
      ["5", "MXR5T", "J19", "3.7", "5", "25"],
      ["6", "MXR5T", "J19", "5.5", "7.5", "40"],
      ["7", "MXR5T", "H18", "3.7", "5", "14"],
      ["8", "MXR5T", "H18", "5.5", "7.5", "20"],
      ["9", "MXR5T", "M4", "3.7", "5", "50"],
    ],
  },
];

const submersibleCategories: SubmersibleCategory[] = [
  {
    id: "v4",
    badge: "V4",
    title: "V4 Submersible Pumps",
    description: '4" Borewell Submersible Pumpset — Single Phase & Three Phase Heavy Type.',
    products: v4Products,
  },
  {
    id: "v5",
    badge: "V5",
    title: "V5 Submersible Pumps",
    description: '5" Borewell Submersible Pumpset — Three Phase High Head & Low Head Heavy Type.',
    products: v5Products,
  },
  {
    id: "v6",
    badge: "V6",
    title: "V6 Submersible Pumps",
    description: '6" Borewell Submersible Pumpset — Radial Flow & Mixed Flow.',
    products: v6Products,
  },
];

function SubmersibleCategoryCarousel({ category }: { category: SubmersibleCategory }) {
  const [productIndex, setProductIndex] = useState(0);
  const totalProducts = category.products.length;
  const safeIndex = totalProducts > 0 ? Math.min(productIndex, totalProducts - 1) : 0;
  const activeProduct = totalProducts > 0 ? category.products[safeIndex] : undefined;
  const visibleRows = activeProduct
    ? activeProduct.columns || category.id === "v5"
      ? activeProduct.rows
      : activeProduct.rows.slice(0, 5)
    : [];

  const columns = activeProduct?.columns ?? [
    "SL.NO",
    "MODEL",
    "PUMP TYPE",
    "KW",
    "HP",
    activeProduct?.stageColumnLabel ?? "PUMP STAGE",
  ];

  const handlePrevProduct = () => {
    if (totalProducts <= 1) return;
    setProductIndex((prev) => (prev > 0 ? prev - 1 : totalProducts - 1));
  };

  const handleNextProduct = () => {
    if (totalProducts <= 1) return;
    setProductIndex((prev) => (prev + 1 < totalProducts ? prev + 1 : 0));
  };

  return (
    <section
      className="submersible-category-block"
      aria-labelledby={`submersible-${category.id}-title`}
    >
      <div className="submersible-category-block-head">
        <div>
          <span className="submersible-category-pill">{category.badge} CATEGORY</span>
          <h3 id={`submersible-${category.id}-title`}>{category.title}</h3>
        </div>
        {totalProducts > 0 && (
          <span className="submersible-nav-counter">
            Product {safeIndex + 1} of {totalProducts}
          </span>
        )}
      </div>

      <div className="submersible-carousel-shell">
        <button
          type="button"
          className="submersible-carousel-arrow submersible-carousel-arrow--left"
          onClick={handlePrevProduct}
          disabled={totalProducts <= 1}
          aria-label={`Previous product in ${category.title}`}
        >
          <ArrowLeft size={20} aria-hidden="true" />
        </button>

        <article className="monoblock-variation-card submersible-category-card">
          <figure className="monoblock-variation-media">
            <div className="monoblock-variation-img-wrap submersible-variation-img-wrap">
              {activeProduct?.image ? (
                <img
                  key={activeProduct.id}
                  src={activeProduct.image}
                  alt={activeProduct.imageAlt ?? activeProduct.title}
                  decoding="async"
                />
              ) : (
                <div className="submersible-empty-media" aria-hidden="true">
                  <span>{category.badge}</span>
                  <small>Image Pending</small>
                </div>
              )}
            </div>
            <figcaption>
              <span>{category.badge}</span>
              {activeProduct ? activeProduct.subtitle : category.description}
            </figcaption>
          </figure>

          <div className="monoblock-variation-table-panel">
            <div className="monoblock-variation-title-row">
              <h4>{activeProduct ? activeProduct.title : category.title}</h4>
            </div>

            {visibleRows.length > 0 ? (
              <div className="monoblock-table-scroll">
                <table className="monoblock-spec-table">
                  <thead>
                    <tr>
                      {columns.map((col) => (
                        <th scope="col" key={col}>
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row, idx) => (
                      <tr key={`${activeProduct!.id}-${idx}`}>
                        {row.map((cell, cellIdx) => (
                          <td
                            key={`${activeProduct!.id}-${idx}-${cellIdx}`}
                            data-label={columns[cellIdx]}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="submersible-empty-panel">
                <p>{category.emptyMessage}</p>
              </div>
            )}

          </div>
        </article>

        <button
          type="button"
          className="submersible-carousel-arrow submersible-carousel-arrow--right"
          onClick={handleNextProduct}
          disabled={totalProducts <= 1}
          aria-label={`Next product in ${category.title}`}
        >
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}

export function SubmersibleVariationsSection({
  filter = "all",
  showHeader = true,
}: {
  filter?: SubmersibleVariationFilter;
  showHeader?: boolean;
}) {
  const shownCategories = submersibleCategories
    .map((category) => {
      if (filter === "all") return category;

      const filterConfig: Partial<
        Record<
          Exclude<SubmersibleVariationFilter, "all">,
          {
            categoryId: "v4" | "v5" | "v6";
            title: string;
            description: string;
            products: SubmersibleProduct[];
          }
        >
      > = {
        "v4-single-phase": {
          categoryId: "v4",
          title: '4″ Borewell Submersible Pumpsets — Single Phase',
          description: "Single-phase 4-inch borewell submersible pumpsets.",
          products: v4Products.filter((product) =>
            product.id.startsWith("v4-single"),
          ),
        },
        "v4-three-phase": {
          categoryId: "v4",
          title: '4″ Borewell Submersible Pumpsets — Three Phase',
          description: "Three-phase 4-inch borewell submersible pumpsets.",
          products: v4Products.filter((product) =>
            product.id.startsWith("v4-three"),
          ),
        },
        "v6-radial-flow": {
          categoryId: "v6",
          title: '6″ Borewell Submersible Pumpsets — Radial Flow',
          description: "Radial-flow 6-inch borewell submersible pumpsets.",
          products: v6Products.filter((product) =>
            product.id.startsWith("v6-radial"),
          ),
        },
        "v6-mixed-flow": {
          categoryId: "v6",
          title: '6″ Borewell Submersible Pumpsets — Mixed Flow',
          description: "Mixed-flow 6-inch borewell submersible pumpsets.",
          products: v6Products.filter((product) =>
            product.id.startsWith("v6-mixed"),
          ),
        },
        "v5-three-phase-high-head": {
          categoryId: "v5",
          title: '5″ Borewell Submersible Pumpsets — Three Phase High Head',
          description: "Three-phase high-head 5-inch borewell submersible pumpsets.",
          products: v5Products.filter((product) =>
            product.id.startsWith("v5-three-high"),
          ),
        },
        "v5-three-phase-low-head": {
          categoryId: "v5",
          title: '5″ Borewell Submersible Pumpsets — Three Phase Low Head',
          description: "Three-phase low-head 5-inch borewell submersible pumpsets.",
          products: v5Products.filter((product) =>
            product.id.startsWith("v5-three-low"),
          ),
        },
      };
      const config = filterConfig[filter];
      if (!config || category.id !== config.categoryId) return undefined;
      return {
        ...category,
        title: config.title,
        description: config.description,
        products: config.products,
      };
    })
    .filter((category): category is SubmersibleCategory => Boolean(category));

  return (
    <section
      className="monoblock-variations submersible-variations"
      aria-labelledby="submersible-variations-title"
    >
      {showHeader && (
        <div className="monoblock-variations-head">
          <span className="eyebrow">SUBMERSIBLE CATEGORIES</span>
          <h2 id="submersible-variations-title">
            Submersible Pump Categories &amp; Specifications
          </h2>
          <p>
            Explore MAXBEE&apos;s V4, V5, and V6 borewell submersible categories.
            Use the left and right arrows to browse products in each category.
          </p>
        </div>
      )}

      <div className="submersible-categories-stack">
        {shownCategories.map((category) => (
          <SubmersibleCategoryCarousel key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
