import { describe, expect, it } from "vitest";

import {
  getClassesForCampus,
  getClassDetailsForCampus,
  isValidIndianMobileNumber,
} from "@/lib/admissions-rules";

describe("admissions rules", () => {
  it("accepts a valid 10-digit Indian mobile number", () => {
    expect(isValidIndianMobileNumber("9119300212")).toBe(true);
  });

  it("rejects Indian mobile numbers with the wrong length or starting digit", () => {
    expect(isValidIndianMobileNumber("911930021")).toBe(false);
    expect(isValidIndianMobileNumber("5119300212")).toBe(false);
  });

  it("offers Playgroup through Grade 3 at Rama Vihar but not Grade 4", () => {
    const availableClasses = getClassesForCampus("rama-vihar").map((grade) => grade.id);

    expect(availableClasses).toContain("playgroup");
    expect(availableClasses).toContain("grade-3");
    expect(availableClasses).not.toContain("grade-4");
  });

  it("offers Grades 4 through 8 at Pur Road", () => {
    const availableClasses = getClassesForCampus("pur-road").map((grade) => grade.id);

    expect(availableClasses).toContain("grade-4");
    expect(availableClasses).toContain("grade-8");
  });

  it("uses 30 students and two teachers for Playgroup to Senior KG at both campuses", () => {
    expect(getClassDetailsForCampus("playgroup", "pur-road")).toEqual({
      studentsPerClass: 30,
      teachersPerClass: 2,
    });
    expect(getClassDetailsForCampus("senior-kg", "rama-vihar")).toEqual({
      studentsPerClass: 30,
      teachersPerClass: 2,
    });
  });

  it("uses 32 students per class for Grades 1 to 8 at Pur Road", () => {
    expect(getClassDetailsForCampus("grade-1", "pur-road")).toEqual({
      studentsPerClass: 32,
      teachersPerClass: null,
    });
    expect(getClassDetailsForCampus("grade-8", "pur-road")).toEqual({
      studentsPerClass: 32,
      teachersPerClass: null,
    });
  });

  it("uses 30 students and two teachers for Grades 1 to 3 at Rama Vihar", () => {
    expect(getClassDetailsForCampus("grade-1", "rama-vihar")).toEqual({
      studentsPerClass: 30,
      teachersPerClass: 2,
    });
    expect(getClassDetailsForCampus("grade-3", "rama-vihar")).toEqual({
      studentsPerClass: 30,
      teachersPerClass: 2,
    });
    expect(getClassDetailsForCampus("grade-4", "rama-vihar")).toBeUndefined();
  });
});