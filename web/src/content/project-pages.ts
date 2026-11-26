import type { PageContent } from "./types";
import { projectLakeMichiganPage } from "./project-lake-michigan";
import { projectLakeEriePage } from "./project-lake-erie";
import { projectTelluridePage } from "./project-telluride";
import { projectPalmSpringsPage } from "./project-palm-springs";

export const projectPages: Record<string, PageContent> = {
  "lake-michigan": projectLakeMichiganPage,
  "lake-erie": projectLakeEriePage,
  telluride: projectTelluridePage,
  "palm-springs": projectPalmSpringsPage,
};
