import React from "react";
import YearWiseAcademicDocuments from "../components/academics/YearWiseAcademicDocuments";
import { timetableByYear } from "../data/academicDocuments";

export default function TimeTables() {
  return (
    <YearWiseAcademicDocuments
      title="Time Tables"
      description="Explore the year-wise class time tables for the B.Tech programme in Computer Science and Engineering (Data Science)."
      years={timetableByYear}
      documentType="Time Tables"
    />
  );
}
