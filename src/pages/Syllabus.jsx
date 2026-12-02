import React from "react";
import YearWiseAcademicDocuments from "../components/academics/YearWiseAcademicDocuments";
import { syllabusByYear } from "../data/academicDocuments.js";

export default function Syllabus() {
  return (
    <YearWiseAcademicDocuments
      title="Syllabus Books"
      description="Explore the year-wise syllabus books for the B.Tech programme in Computer Science and Engineering (Data Science)."
      years={syllabusByYear}
      documentType="Syllabus"
    />
  );
}
