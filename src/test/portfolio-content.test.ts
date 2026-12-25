import { describe, expect, it } from "vitest";
import { contact, projects } from "@/content/portfolio";

const byTitle = (title: string) => projects.find((project) => project.title === title);

describe("portfolio content stays accurate", () => {
  it("lists Atria Grand LibraryAI and MiniRAG as completed projects", () => {
    expect(byTitle("Atria Grand LibraryAI")?.status).toBe("Completed");
    expect(byTitle("MiniRAG — Local Knowledge Base Assistant")?.status).toBe("Completed");
  });

  it("links the real project repositories", () => {
    expect(byTitle("Corporate Expense Anomaly Auditor")?.github).toBe(
      "https://github.com/yasirashrafbhat3/corporate-expense-anomaly-auditor"
    );
    expect(byTitle("CleanSlate")?.github).toBe("https://github.com/yasirashrafbhat3/CleanSlate");
    expect(byTitle("Student Data Pipeline")?.github).toBe(
      "https://github.com/yasirashrafbhat3/student-data-pipeline-project"
    );
  });

  it("uses the real contact profiles", () => {
    expect(contact.github).toBe("https://github.com/yasirashrafbhat3");
    expect(contact.linkedin).toBe("https://www.linkedin.com/in/yasir-ashraf-bhat-b9196a285/");
    expect(contact.email).toBe("bhatyasir5562@gmail.com");
  });
});
