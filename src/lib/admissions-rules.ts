import {
  campusDetails,
  classCapacityRules,
  gradeSequence,
  type CampusId,
} from "@/content/site";

export function isCampusId(value: unknown): value is CampusId {
  return campusDetails.some((campus) => campus.id === value);
}

export function getClassesForCampus(campusId: CampusId) {
  const campus = campusDetails.find((entry) => entry.id === campusId);
  if (!campus) return [];

  return gradeSequence.filter(
    (grade) =>
      grade.stage === "early" ||
      (grade.gradeNumber !== null && grade.gradeNumber <= campus.gradeLimit),
  );
}

export function getClassDetailsForCampus(classId: string, campusId: CampusId) {
  const grade = gradeSequence.find((entry) => entry.id === classId);
  if (!grade) return undefined;

  const rule = classCapacityRules.find((entry) => {
    if (!entry.campusIds.includes(campusId)) return false;
    if (entry.stage !== grade.stage) return false;
    if (grade.stage === "early") return true;
    if (grade.gradeNumber === null || entry.minimumGrade === null || entry.maximumGrade === null) {
      return false;
    }
    return grade.gradeNumber >= entry.minimumGrade && grade.gradeNumber <= entry.maximumGrade;
  });

  if (!rule) return undefined;

  return {
    studentsPerClass: rule.studentsPerClass,
    teachersPerClass: rule.teachersPerClass,
  };
}

export function isValidIndianMobileNumber(value: string) {
  return /^[6-9][0-9]{9}$/.test(value);
}