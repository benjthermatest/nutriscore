import { homePages } from "./home.js";
import { nutritionPages } from "./nutrition.js";
import { trainingPages } from "./training.js";
import { goalPages } from "./goals.js";
import { profilePages } from "./profiles.js";
import { morePages } from "./more.js";
import { pratiquePages } from "./pratique.js";
import { easyPages } from "./faciles.js";
import { accountPages } from "./compte.js";
import { freePages } from "./gratuit.js";
import { publicitePages } from "./publicite.js";
import { feedbackPages } from "./feedback.js";
import { modulePages } from "./modules.js";
import { generalNutritionPages } from "./nutrition-generale.js";
import { testPages } from "./tests.js";
import { yogaPages } from "./yoga.js";
import { isFree } from "./acces.js";

export const pages = [
  ...homePages,
  ...freePages,
  ...publicitePages,
  ...feedbackPages,
  ...modulePages,
  ...testPages,
  ...yogaPages,
  ...nutritionPages,
  ...generalNutritionPages,
  ...pratiquePages,
  ...trainingPages,
  ...easyPages,
  ...goalPages,
  ...profilePages,
  ...morePages,
  ...accountPages,
].map((page) => ({ ...page, access: isFree(page.slug) ? "free" : "paid" }));
