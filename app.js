/**
 * Pet Nutrition & Feeding Calculator
 * Application Logic & Controller
 */

// 1. Core Data Constants
const BREEDS_DB = {
  dog: [
    { name: 'Labrador Retriever', minWt: 25, maxWt: 35, adjustment: 0.90, desc: 'Prone to obesity; lower metabolic rate.' },
    { name: 'Golden Retriever', minWt: 25, maxWt: 34, adjustment: 0.95, desc: 'Slightly obesity prone.' },
    { name: 'German Shepherd', minWt: 29, maxWt: 45, adjustment: 1.00, desc: 'Standard metabolic rate.' },
    { name: 'French Bulldog', minWt: 9, maxWt: 13, adjustment: 0.85, desc: 'Brachycephalic, low activity, easily gains weight.' },
    { name: 'Beagle', minWt: 9, maxWt: 14, adjustment: 0.90, desc: 'Highly food motivated, prone to obesity.' },
    { name: 'Poodle (Standard)', minWt: 20, maxWt: 32, adjustment: 1.00, desc: 'Standard metabolic rate.' },
    { name: 'Poodle (Miniature)', minWt: 5, maxWt: 9, adjustment: 1.05, desc: 'Slightly higher metabolic rate.' },
    { name: 'Chihuahua', minWt: 1.5, maxWt: 3.0, adjustment: 1.10, desc: 'High metabolic rate relative to weight.' },
    { name: 'Pug', minWt: 6, maxWt: 9, adjustment: 0.80, desc: 'Low energy expenditure; highly prone to weight gain.' },
    { name: 'Border Collie', minWt: 14, maxWt: 22, adjustment: 1.20, desc: 'Extremely high energy; high metabolic requirement.' },
    { name: 'Siberian Husky', minWt: 16, maxWt: 27, adjustment: 1.10, desc: 'Highly efficient metabolism, active.' },
    { name: 'Boxer', minWt: 25, maxWt: 32, adjustment: 1.05, desc: 'High energy, athletic breed.' },
    { name: 'Great Dane', minWt: 50, maxWt: 80, adjustment: 0.95, desc: 'Giant breed; growth and calcium control important.' },
    { name: 'Dachshund', minWt: 7, maxWt: 14, adjustment: 0.90, desc: 'Low stature, prone to obesity, spinal care critical.' },
    { name: 'Shih Tzu', minWt: 4, maxWt: 7.5, adjustment: 0.95, desc: 'Moderate metabolic rate.' },
    { name: 'Yorkshire Terrier', minWt: 1.5, maxWt: 3.2, adjustment: 1.05, desc: 'Toy breed; fast metabolism.' },
    { name: 'Bulldog', minWt: 18, maxWt: 23, adjustment: 0.80, desc: 'Low energy, prone to breathing difficulties and obesity.' },
    { name: 'Rottweiler', minWt: 36, maxWt: 61, adjustment: 0.90, desc: 'Large, muscular, prone to obesity and joint issues.' },
    { name: 'Boston Terrier', minWt: 5, maxWt: 11, adjustment: 0.95, desc: 'Active but brachycephalic; moderate metabolism.' },
    { name: 'Pembroke Welsh Corgi', minWt: 11, maxWt: 14, adjustment: 0.85, desc: 'Low stature, active, highly prone to weight gain.' },
    { name: 'Australian Shepherd', minWt: 18, maxWt: 29, adjustment: 1.05, desc: 'High energy, agile herding dog.' },
    { name: 'Cavalier King Charles Spaniel', minWt: 6, maxWt: 8, adjustment: 0.95, desc: 'Affectionate lap dog, moderate energy.' },
    { name: 'Cocker Spaniel', minWt: 12, maxWt: 16, adjustment: 0.95, desc: 'Sturdy, active sporting dog.' },
    { name: 'Doberman Pinscher', minWt: 27, maxWt: 45, adjustment: 1.00, desc: 'Lean, active, muscular watchdog.' },
    { name: 'Miniature Schnauzer', minWt: 5, maxWt: 9, adjustment: 0.95, desc: 'Alert, active watch dog, prone to hyperlipidemia.' },
    { name: 'Maltese', minWt: 1.8, maxWt: 3.2, adjustment: 1.00, desc: 'Toy breed, low to moderate energy.' },
    { name: 'Bernese Mountain Dog', minWt: 32, maxWt: 52, adjustment: 0.90, desc: 'Giant breed, low to moderate energy.' },
    { name: 'Great Pyrenees', minWt: 39, maxWt: 52, adjustment: 0.85, desc: 'Guardian breed, calm and low metabolic rate.' },
    { name: 'Greyhound', minWt: 27, maxWt: 36, adjustment: 1.10, desc: 'Lean athletic sprinter, higher metabolic rate.' },
    { name: 'Pit Bull Terrier', minWt: 14, maxWt: 27, adjustment: 1.05, desc: 'Muscular, high energy, active.' },
    { name: 'Pomeranian', minWt: 1.4, maxWt: 3.2, adjustment: 1.05, desc: 'Spirited tiny toy breed, active.' },
    { name: 'German Shorthaired Pointer', minWt: 20, maxWt: 32, adjustment: 1.10, desc: 'Highly active sporting dog; fast metabolism.' },
    { name: 'Shetland Sheepdog', minWt: 7, maxWt: 11, adjustment: 1.05, desc: 'Energetic herding breed; standard metabolism.' },
    { name: 'Mastiff', minWt: 54, maxWt: 104, adjustment: 0.85, desc: 'Giant breed; low energy; prone to obesity.' },
    { name: 'Brittany', minWt: 14, maxWt: 18, adjustment: 1.10, desc: 'Energetic, athletic gundog; high metabolic rate.' },
    { name: 'Havanese', minWt: 3, maxWt: 6, adjustment: 0.95, desc: 'Small, sturdy toy breed; moderate energy.' },
    { name: 'Cane Corso', minWt: 41, maxWt: 50, adjustment: 0.95, desc: 'Large, muscular guardian breed; standard metabolism.' },
    { name: 'English Springer Spaniel', minWt: 18, maxWt: 23, adjustment: 1.05, desc: 'Active, athletic sporting breed.' },
    { name: 'Belgian Malinois', minWt: 18, maxWt: 36, adjustment: 1.20, desc: 'Very high energy working dog; extremely high metabolism.' },
    { name: 'Basset Hound', minWt: 18, maxWt: 29, adjustment: 0.80, desc: 'Heavy-boned, low activity; prone to weight gain.' },
    { name: 'Collie', minWt: 23, maxWt: 34, adjustment: 1.00, desc: 'Active herding breed; standard metabolism.' },
    { name: 'Weimaraner', minWt: 25, maxWt: 41, adjustment: 1.10, desc: 'Athletic, high energy sporting breed.' },
    { name: 'Vizsla', minWt: 20, maxWt: 30, adjustment: 1.10, desc: 'Very active, muscular hunter; high metabolism.' },
    { name: 'Shiba Inu', minWt: 8, maxWt: 10, adjustment: 1.00, desc: 'Alert, agile; standard metabolism.' },
    { name: 'Bichon Frise', minWt: 5, maxWt: 8, adjustment: 0.95, desc: 'Cheerfully active toy companion.' },
    { name: 'Rhodesian Ridgeback', minWt: 32, maxWt: 39, adjustment: 1.05, desc: 'Large, athletic hunter; active metabolism.' },
    { name: 'Newfoundland', minWt: 45, maxWt: 68, adjustment: 0.85, desc: 'Giant breed; low active; sweet temperament.' },
    { name: 'Akita', minWt: 32, maxWt: 59, adjustment: 0.95, desc: 'Large, powerful watchdog; standard metabolism.' },
    { name: 'St. Bernard', minWt: 54, maxWt: 82, adjustment: 0.85, desc: 'Giant breed; calm, low metabolic output.' },
    { name: 'Mixed Breed (Dog)', minWt: 8, maxWt: 25, adjustment: 1.00, desc: 'Balanced average genetic profile.' }
  ],
  cat: [
    { name: 'Domestic Shorthair', minWt: 3.5, maxWt: 5.5, adjustment: 1.00, desc: 'Standard feline metabolism.' },
    { name: 'Domestic Longhair', minWt: 3.5, maxWt: 6.0, adjustment: 1.00, desc: 'Standard feline metabolism.' },
    { name: 'Maine Coon', minWt: 4.5, maxWt: 10.0, adjustment: 1.00, desc: 'Large breed, slower growth.' },
    { name: 'Siamese', minWt: 2.5, maxWt: 4.5, adjustment: 1.15, desc: 'Highly active, nervous energy, higher metabolic rate.' },
    { name: 'Bengal', minWt: 4.0, maxWt: 7.0, adjustment: 1.10, desc: 'Extremely active, high lean muscle percentage.' },
    { name: 'Ragdoll', minWt: 4.5, maxWt: 9.0, adjustment: 0.90, desc: 'Placid temperament, prone to inactivity.' },
    { name: 'Persian', minWt: 3.0, maxWt: 5.5, adjustment: 0.90, desc: 'Brachycephalic, quiet, low metabolic rate.' },
    { name: 'British Shorthair', minWt: 4.0, maxWt: 7.5, adjustment: 0.85, desc: 'Sturdy, quiet breed; highly prone to obesity.' },
    { name: 'Sphynx', minWt: 3.0, maxWt: 5.0, adjustment: 1.25, desc: 'No hair coat; requires high thermogenic energy output.' },
    { name: 'Abyssinian', minWt: 3.0, maxWt: 4.5, adjustment: 1.10, desc: 'Athletic, high activity levels.' },
    { name: 'Birman', minWt: 2.7, maxWt: 5.4, adjustment: 1.00, desc: 'Sweet, quiet, moderate activity.' },
    { name: 'Russian Blue', minWt: 3.6, maxWt: 6.8, adjustment: 1.00, desc: 'Quiet, reserved, standard metabolism.' },
    { name: 'Scottish Fold', minWt: 2.7, maxWt: 5.9, adjustment: 0.90, desc: 'Sturdy, quiet, prone to joint issues.' },
    { name: 'American Shorthair', minWt: 3.6, maxWt: 6.8, adjustment: 0.95, desc: 'Robust, adaptable, moderate energy.' },
    { name: 'Devon Rex', minWt: 2.3, maxWt: 4.5, adjustment: 1.15, desc: 'Active, high metabolism, fine curly coat.' },
    { name: 'Burmese', minWt: 3.6, maxWt: 6.4, adjustment: 1.05, desc: 'Playful, muscular, active.' },
    { name: 'Oriental Shorthair', minWt: 2.3, maxWt: 4.5, adjustment: 1.15, desc: 'Extremely active, lean, vocal.' },
    { name: 'Mixed Breed (Cat)', minWt: 3.5, maxWt: 5.5, adjustment: 1.00, desc: 'Standard feline metabolic profile.' }
  ]
};

const INGREDIENTS_DB = {
  // Meats (Proteins)
  'beef_85': { name: 'Ground Beef (85% lean)', kcal: 215, protein: 18.6, fat: 15.0, carbs: 0.0, water: 65.0, calcium: 12, phosphorus: 180, category: 'Protein' },
  'beef_95': { name: 'Ground Beef (95% lean)', kcal: 137, protein: 21.4, fat: 5.0, carbs: 0.0, water: 73.0, calcium: 10, phosphorus: 200, category: 'Protein' },
  'turkey_93': { name: 'Ground Turkey (93% lean)', kcal: 150, protein: 18.5, fat: 8.0, carbs: 0.0, water: 72.0, calcium: 15, phosphorus: 190, category: 'Protein' },
  'chicken_breast': { name: 'Chicken Breast (cooked)', kcal: 165, protein: 31.0, fat: 3.6, carbs: 0.0, water: 65.0, calcium: 15, phosphorus: 220, category: 'Protein' },
  'chicken_thigh': { name: 'Chicken Thigh (cooked)', kcal: 177, protein: 24.0, fat: 8.0, carbs: 0.0, water: 67.0, calcium: 12, phosphorus: 190, category: 'Protein' },
  'chicken_ground': { name: 'Ground Chicken (cooked)', kcal: 185, protein: 23.0, fat: 9.5, carbs: 0.0, water: 66.0, calcium: 15, phosphorus: 180, category: 'Protein' },
  'pork_85': { name: 'Ground Pork (85% lean)', kcal: 240, protein: 22.0, fat: 16.0, carbs: 0.0, water: 60.0, calcium: 15, phosphorus: 190, category: 'Protein' },
  'lamb_ground': { name: 'Ground Lamb (cooked)', kcal: 280, protein: 20.0, fat: 21.0, carbs: 0.0, water: 57.0, calcium: 16, phosphorus: 180, category: 'Protein' },
  'salmon': { name: 'Salmon (cooked)', kcal: 206, protein: 22.0, fat: 12.0, carbs: 0.0, water: 64.0, calcium: 12, phosphorus: 250, category: 'Protein' },
  'cod': { name: 'Cod (cooked)', kcal: 105, protein: 23.0, fat: 1.0, carbs: 0.0, water: 75.0, calcium: 16, phosphorus: 200, category: 'Protein' },
  'sardines': { name: 'Sardines (canned in water)', kcal: 185, protein: 25.0, fat: 10.5, carbs: 0.0, water: 63.0, calcium: 382, phosphorus: 366, category: 'Protein' },
  'egg': { name: 'Egg (cooked, whole)', kcal: 155, protein: 13.0, fat: 11.0, carbs: 1.1, water: 74.0, calcium: 50, phosphorus: 172, category: 'Protein' },
  
  // Organs
  'beef_liver': { name: 'Beef Liver (cooked)', kcal: 175, protein: 29.0, fat: 5.0, carbs: 4.0, water: 60.0, calcium: 5, phosphorus: 380, category: 'Organ' },
  'chicken_liver': { name: 'Chicken Liver (cooked)', kcal: 172, protein: 25.8, fat: 6.4, carbs: 0.9, water: 65.0, calcium: 8, phosphorus: 290, category: 'Organ' },
  'beef_heart': { name: 'Beef Heart & Gizzard (cooked)', kcal: 165, protein: 28.0, fat: 5.0, carbs: 0.0, water: 65.0, calcium: 6, phosphorus: 210, category: 'Organ' },
  'chicken_heart': { name: 'Chicken Heart & Gizzard (cooked)', kcal: 150, protein: 26.0, fat: 4.5, carbs: 0.0, water: 68.0, calcium: 8, phosphorus: 200, category: 'Organ' },
  'beef_kidney': { name: 'Beef Kidney (cooked)', kcal: 140, protein: 25.0, fat: 4.0, carbs: 0.0, water: 70.0, calcium: 12, phosphorus: 260, category: 'Organ' },
  
  // Carbohydrates & Veggies
  'sweet_potato': { name: 'Sweet Potato (cooked)', kcal: 90, protein: 2.0, fat: 0.1, carbs: 21.0, water: 76.0, calcium: 30, phosphorus: 32, category: 'Carb/Veg' },
  'pumpkin': { name: 'Pumpkin (pureed)', kcal: 34, protein: 1.0, fat: 0.1, carbs: 8.0, water: 90.0, calcium: 21, phosphorus: 30, category: 'Carb/Veg' },
  'carrot': { name: 'Carrot (cooked)', kcal: 35, protein: 0.8, fat: 0.2, carbs: 8.0, water: 90.0, calcium: 30, phosphorus: 35, category: 'Carb/Veg' },
  'spinach': { name: 'Spinach (cooked)', kcal: 23, protein: 3.0, fat: 0.3, carbs: 3.8, water: 91.0, calcium: 99, phosphorus: 49, category: 'Carb/Veg' },
  'broccoli': { name: 'Broccoli (cooked)', kcal: 35, protein: 2.4, fat: 0.4, carbs: 7.0, water: 89.0, calcium: 47, phosphorus: 66, category: 'Carb/Veg' },
  'butternut_squash': { name: 'Butternut Squash (cooked)', kcal: 40, protein: 0.9, fat: 0.1, carbs: 10.0, water: 88.0, calcium: 41, phosphorus: 33, category: 'Carb/Veg' },
  'zucchini': { name: 'Zucchini (cooked)', kcal: 16, protein: 1.2, fat: 0.2, carbs: 3.3, water: 94.0, calcium: 16, phosphorus: 32, category: 'Carb/Veg' },
  'peas': { name: 'Green Peas (cooked)', kcal: 84, protein: 5.4, fat: 0.2, carbs: 15.6, water: 78.0, calcium: 25, phosphorus: 108, category: 'Carb/Veg' },
  'oats': { name: 'Oats (cooked)', kcal: 71, protein: 2.5, fat: 1.4, carbs: 12.0, water: 84.0, calcium: 8, phosphorus: 77, category: 'Carb/Veg' },
  'quinoa': { name: 'Quinoa (cooked)', kcal: 120, protein: 4.4, fat: 1.9, carbs: 21.3, water: 72.0, calcium: 17, phosphorus: 152, category: 'Carb/Veg' },
  'white_rice': { name: 'White Rice (cooked)', kcal: 130, protein: 2.7, fat: 0.3, carbs: 28.0, water: 68.0, calcium: 3, phosphorus: 28, category: 'Carb/Veg' },
  'brown_rice': { name: 'Brown Rice (cooked)', kcal: 112, protein: 2.6, fat: 0.9, carbs: 23.5, water: 72.0, calcium: 10, phosphorus: 83, category: 'Carb/Veg' },
  'blueberries': { name: 'Blueberries (fresh)', kcal: 57, protein: 0.7, fat: 0.3, carbs: 14.5, water: 84.0, calcium: 6, phosphorus: 12, category: 'Carb/Veg' },
  
  // Oils, Fats & Supplements
  'salmon_oil': { name: 'Salmon Oil', kcal: 900, protein: 0.0, fat: 100.0, carbs: 0.0, water: 0.0, calcium: 0, phosphorus: 0, category: 'Fat/Oil' },
  'coconut_oil': { name: 'Coconut Oil', kcal: 862, protein: 0.0, fat: 100.0, carbs: 0.0, water: 0.0, calcium: 0, phosphorus: 0, category: 'Fat/Oil' },
  'olive_oil': { name: 'Olive Oil', kcal: 884, protein: 0.0, fat: 100.0, carbs: 0.0, water: 0.0, calcium: 0, phosphorus: 0, category: 'Fat/Oil' },
  'kelp_powder': { name: 'Kelp Powder', kcal: 150, protein: 6.0, fat: 1.0, carbs: 30.0, water: 10.0, calcium: 1680, phosphorus: 240, category: 'Supplement' },
  'calcium_carbonate': { name: 'Calcium Supplement (CaCO3)', kcal: 0, protein: 0.0, fat: 0.0, carbs: 0.0, water: 0.0, calcium: 40000, phosphorus: 0, category: 'Supplement' }
};

const BCS_DETAILS = {
  1: { title: 'BCS 1: Emaciated', rating: 'underweight', text: 'Ribs, lumbar vertebrae, pelvic bones, and all bony prominences visible from a distance. No discernible body fat. Obvious loss of muscle mass.' },
  2: { title: 'BCS 2: Very Thin', rating: 'underweight', text: 'Ribs, lumbar vertebrae, and pelvic bones easily visible. No palpable fat. Bony prominences evident. Minimal loss of muscle mass.' },
  3: { title: 'BCS 3: Thin', rating: 'underweight', text: 'Ribs easily palpable and may be visible with no palpable fat. Tops of lumbar vertebrae visible. Pelvic bones becoming prominent. Obvious waist and abdominal tuck.' },
  4: { title: 'BCS 4: Underweight', rating: 'underweight', text: 'Ribs easily palpable, with minimal fat cover. Waist easily noted when viewed from above. Abdominal tuck evident.' },
  5: { title: 'BCS 5: Ideal Weight', rating: 'ideal', text: 'Ribs palpable without excess fat cover. Waist observed behind ribs when viewed from above. Abdomen tucked up when viewed from the side.' },
  6: { title: 'BCS 6: Overweight', rating: 'overweight', text: 'Ribs palpable with slight excess fat cover. Waist is discernible from above but not prominent. Abdominal tuck apparent but reduced.' },
  7: { title: 'BCS 7: Heavy', rating: 'overweight', text: 'Ribs difficult to palpate under heavy fat cover. Noticeable fat deposits over lumbar area and base of tail. Waist absent or barely visible. Abdominal tuck may be absent.' },
  8: { title: 'BCS 8: Obese', rating: 'overweight', text: 'Ribs not palpable under very thick fat cover, or palpable only with significant pressure. Heavy fat deposits over lumbar area and tail base. Waist absent. No abdominal tuck.' },
  9: { title: 'BCS 9: Severely Obese', rating: 'overweight', text: 'Massive fat deposits over thorax, spine, and tail base. Waist and abdominal tuck absent. Fat deposits on neck and limbs. Distended abdomen.' }
};

// 2. Application State Management
class PetFoodApp {
  constructor() {
    this.currentStep = 1;
    this.unitSystem = 'imperial'; // 'metric' (kg, g) or 'imperial' (lbs, oz)
    
    // Pet Profile data
    this.petName = '';
    this.species = 'dog';
    this.selectedBreeds = [];
    this.ageYears = 3;
    this.isSpayed = true;
    this.activityLevel = 'normal';
    
    // Weight Goals data
    this.currentWeight = 22;
    this.idealWeight = 22;
    this.bcs = 5;
    this.weightGoal = 'maintain';
    
    // Food data
    this.foodMode = 'commercial'; // 'commercial' or 'fresh'
    this.commType = 'dry'; // 'dry' or 'wet'
    this.commKcal = 3500;
    this.commKcalUnit = 'kg'; // 'kg', 'cup', '100g'
    this.commCupWeight = 100;
    this.treatPct = 10;
    this.commProt = null;
    this.commFat = null;
    this.commFiber = null;
    this.commMoist = null;
    this.commCa = null;
    this.commP = null;
    this.recipeIngredients = []; // [{ id, weightGrams }]
    this.batchPeriod = 'daily'; // 'daily', 'weekly', 'custom'
    this.batchDays = 1;
    this.mer = 0;
    
    this.isInitialized = false;
  }

  init() {
    this.cacheDomElements();
    this.setupEventListeners();
    this.restoreTheme();
    this.loadFromLocalStorage();
    this.populateIngredientsDropdown();
    this.renderBcsVisualizer();
    this.updateBcsUI(this.bcs);
    this.updateSelectedBreedTags();
    this.updateStepDisplay();
    this.isInitialized = true;
  }

  cacheDomElements() {
    this.dom = {
      petName: document.getElementById('pet-name'),
      breedSearch: document.getElementById('breed-search-input'),
      breedTags: document.getElementById('breed-tags-container'),
      breedDropdown: document.getElementById('breed-dropdown'),
      ageYears: document.getElementById('pet-age-years'),
      currentWeight: document.getElementById('current-weight'),
      idealWeight: document.getElementById('ideal-weight'),
      breedWeightSuggestion: document.getElementById('breed-weight-suggestion'),
      bcsSlider: document.getElementById('bcs-slider'),
      bcsDescCard: document.getElementById('bcs-desc-card'),
      bcsDescTitle: document.getElementById('bcs-desc-title'),
      bcsDescText: document.getElementById('bcs-desc-text'),
      bcsNodesContainer: document.getElementById('bcs-nodes-container'),
      commFoodType: document.getElementById('comm-food-type'),
      commFoodKcal: document.getElementById('comm-food-kcal'),
      commFoodKcalUnit: document.getElementById('comm-food-kcal-unit'),
      commCupWeightGroup: document.getElementById('comm-cup-weight-group'),
      commCupWeight: document.getElementById('comm-cup-weight'),
      treatPercentage: document.getElementById('treat-percentage'),
      treatPercentageVal: document.getElementById('treat-pct-val'),
      commProt: document.getElementById('comm-prot'),
      commFat: document.getElementById('comm-fat'),
      commFiber: document.getElementById('comm-fiber'),
      commMoist: document.getElementById('comm-moist'),
      commCa: document.getElementById('comm-ca'),
      commP: document.getElementById('comm-p'),
      recipeIngredientSelect: document.getElementById('recipe-ingredient-select'),
      recipeRowsContainer: document.getElementById('recipe-rows-container'),
      summaryWeight: document.getElementById('summary-weight'),
      summaryKcal: document.getElementById('summary-kcal'),
      summaryDensity: document.getElementById('summary-density'),
      summaryWater: document.getElementById('summary-water'),
      macroBarProtein: document.getElementById('macro-bar-protein'),
      macroBarFat: document.getElementById('macro-bar-fat'),
      macroBarCarbs: document.getElementById('macro-bar-carbs'),
      macroValProtein: document.getElementById('macro-val-protein'),
      macroValFat: document.getElementById('macro-val-fat'),
      macroValCarbs: document.getElementById('macro-val-carbs'),
      batchPeriodSelect: document.getElementById('batch-period-select'),
      batchDaysInputContainer: document.getElementById('batch-days-input-container'),
      batchDaysInput: document.getElementById('batch-days-input'),
      foodNoteText: document.getElementById('food-note-text'),
      summaryTargetKcal: document.getElementById('summary-target-kcal'),
      summaryTargetLbl: document.getElementById('summary-target-lbl'),
      summaryMatchPct: document.getElementById('summary-match-pct'),
      btnPrev: document.getElementById('btn-prev'),
      btnNext: document.getElementById('btn-next'),
      themeIcon: document.getElementById('theme-icon'),
      
      // Step panel references
      panels: [
        document.getElementById('step-panel-1'),
        document.getElementById('step-panel-2'),
        document.getElementById('step-panel-3'),
        document.getElementById('step-panel-4')
      ],
      progressSteps: [
        document.getElementById('progress-1'),
        document.getElementById('progress-2'),
        document.getElementById('progress-3'),
        document.getElementById('progress-4')
      ],
      
      // Results output elements
      resMer: document.getElementById('res-mer'),
      resRer: document.getElementById('res-rer'),
      resMultiplier: document.getElementById('res-multiplier'),
      resStatus: document.getElementById('res-status'),
      resAmount: document.getElementById('res-amount'),
      resAmountDesc: document.getElementById('res-amount-desc'),
      resTreatsBox: document.getElementById('res-treats-box'),
      resTreatsKcal: document.getElementById('res-treats-kcal'),
      resTreatsWeight: document.getElementById('res-treats-weight'),
      resChecklistContainer: document.getElementById('res-checklist-container'),
      
      // Results sidebar profile outputs
      resPetProfileTitle: document.getElementById('res-pet-profile-title'),
      resPetSpecies: document.getElementById('res-pet-species'),
      resPetBreed: document.getElementById('res-pet-breed'),
      resPetAge: document.getElementById('res-pet-age'),
      resPetWeight: document.getElementById('res-pet-weight'),
      resPetIdeal: document.getElementById('res-pet-ideal'),
      resPetBcs: document.getElementById('res-pet-bcs')
    };
  }

  setupEventListeners() {
    // Autocomplete breed search events
    this.dom.breedSearch.addEventListener('focus', () => this.showBreedSuggestions());
    this.dom.breedSearch.addEventListener('input', () => this.showBreedSuggestions());
    document.addEventListener('click', (e) => {
      if (!this.dom.breedSearch.contains(e.target) && !this.dom.breedDropdown.contains(e.target)) {
        this.dom.breedDropdown.style.display = 'none';
      }
    });

    // Save inputs automatically on change
    this.dom.petName.addEventListener('change', (e) => {
      this.petName = e.target.value.trim();
      this.saveToLocalStorage();
    });

    this.dom.ageYears.addEventListener('change', (e) => {
      this.ageYears = Math.max(0, parseInt(e.target.value) || 0);
      this.saveToLocalStorage();
    });

    this.dom.currentWeight.addEventListener('change', (e) => {
      this.currentWeight = Math.max(0.1, parseFloat(e.target.value) || 0);
      this.saveToLocalStorage();
    });

    this.dom.idealWeight.addEventListener('change', (e) => {
      this.idealWeight = Math.max(0.1, parseFloat(e.target.value) || 0);
      this.saveToLocalStorage();
    });

    this.dom.commFoodKcal.addEventListener('change', (e) => {
      this.commKcal = Math.max(1, parseFloat(e.target.value) || 0);
      this.saveToLocalStorage();
    });

    this.dom.commFoodKcalUnit.addEventListener('change', (e) => {
      this.commKcalUnit = e.target.value;
      if (this.commKcalUnit === 'cup') {
        this.dom.commCupWeightGroup.style.display = 'none';
      } else {
        this.dom.commCupWeightGroup.style.display = 'flex';
      }
      this.saveToLocalStorage();
    });

    this.dom.commCupWeight.addEventListener('change', (e) => {
      this.commCupWeight = Math.max(1, parseInt(e.target.value) || 0);
      this.saveToLocalStorage();
    });

    this.dom.treatPercentage.addEventListener('input', (e) => {
      this.treatPct = parseInt(e.target.value);
      this.saveToLocalStorage();
    });
  }

  // 3. Theme & Unit Utilities
  toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    
    // Toggle SVG icon paths or styles
    if (newTheme === 'light') {
      this.dom.themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`; // Moon icon
    } else {
      this.dom.themeIcon.innerHTML = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`; // Sun icon
    }
    localStorage.setItem('petCalcTheme', newTheme);
  }

  restoreTheme() {
    const savedTheme = localStorage.getItem('petCalcTheme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    if (savedTheme === 'light') {
      this.dom.themeIcon.innerHTML = `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>`;
    } else {
      this.dom.themeIcon.innerHTML = `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>`;
    }
  }

  setUnitSystem(system) {
    if (this.unitSystem === system) return;
    
    const prevSystem = this.unitSystem;
    this.unitSystem = system;
    
    // Toggle active classes on unit buttons
    document.getElementById('btn-unit-metric').classList.toggle('active', system === 'metric');
    document.getElementById('btn-unit-imperial').classList.toggle('active', system === 'imperial');
    
    // Update labels
    document.querySelectorAll('.unit-lbl').forEach(el => {
      el.innerText = system === 'metric' ? 'kg' : 'lbs';
    });

    // Convert values in form fields
    if (prevSystem === 'metric' && system === 'imperial') {
      // kg -> lbs conversion (x 2.20462)
      this.currentWeight = Math.round((this.currentWeight * 2.20462) * 10) / 10;
      this.idealWeight = Math.round((this.idealWeight * 2.20462) * 10) / 10;
    } else if (prevSystem === 'imperial' && system === 'metric') {
      // lbs -> kg conversion (/ 2.20462)
      this.currentWeight = Math.round((this.currentWeight / 2.20462) * 10) / 10;
      this.idealWeight = Math.round((this.idealWeight / 2.20462) * 10) / 10;
    }

    this.dom.currentWeight.value = this.currentWeight;
    this.dom.idealWeight.value = this.idealWeight;
    
    this.updateWeightSuggestion();
    this.renderRecipeRows();
    this.updateRecipeTotals();
    this.saveToLocalStorage();
  }

  // Convert current input weight to kg for standard internal veterinary math
  getWeightInKg(val) {
    return this.unitSystem === 'metric' ? val : val / 2.20462;
  }

  // Convert kg back to user-selected unit system
  kgToUserWeight(kgVal) {
    return this.unitSystem === 'metric' ? kgVal : kgVal * 2.20462;
  }

  // 4. Wizard Step Navigation
  prevStep() {
    if (this.currentStep > 1) {
      this.currentStep--;
      this.updateStepDisplay();
    }
  }

  nextStep() {
    // Validate inputs before moving
    if (this.currentStep === 1) {
      this.petName = this.dom.petName.value.trim();
      if (!this.petName) {
        alert('Please enter a name for your pet.');
        this.dom.petName.focus();
        return;
      }
      this.ageYears = Math.max(0, parseInt(this.dom.ageYears.value) || 0);
    }

    if (this.currentStep === 2) {
      this.currentWeight = Math.max(0.1, parseFloat(this.dom.currentWeight.value) || 0);
      this.idealWeight = Math.max(0.1, parseFloat(this.dom.idealWeight.value) || 0);
    }

    if (this.currentStep === 3) {
      if (this.foodMode === 'commercial') {
        this.commKcal = Math.max(1, parseFloat(this.dom.commFoodKcal.value) || 0);
        this.commCupWeight = Math.max(1, parseInt(this.dom.commCupWeight.value) || 0);
      } else {
        if (this.recipeIngredients.length === 0) {
          alert('Please add at least one ingredient to your fresh recipe.');
          return;
        }
      }
      
      // Calculate final results before showing the plan page
      this.calculateResults();
    }

    if (this.currentStep < 4) {
      this.currentStep++;
      this.updateStepDisplay();
    }
  }

  updateStepDisplay() {
    this.dom.panels.forEach((panel, idx) => {
      panel.classList.toggle('active', idx + 1 === this.currentStep);
    });

    this.dom.progressSteps.forEach((step, idx) => {
      step.classList.toggle('active', idx + 1 === this.currentStep);
      step.classList.toggle('completed', idx + 1 < this.currentStep);
    });

    // Control navigation buttons
    this.dom.btnPrev.disabled = this.currentStep === 1;
    
    if (this.currentStep === 4) {
      this.dom.btnNext.innerHTML = `
        <span>Done</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <path d="M20 6 9 17l-5-5"/>
        </svg>
      `;
      this.dom.btnNext.onclick = () => this.resetCalculator();
    } else {
      this.dom.btnNext.innerHTML = `
        <span>Next</span>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <polyline points="9 18 15 12 9 6"/>
        </svg>
      `;
      this.dom.btnNext.onclick = () => this.nextStep();
    }
  }

  // 5. Autocomplete & Breed Select Handler
  showBreedSuggestions() {
    const query = this.dom.breedSearch.value.trim().toLowerCase();
    const dropdown = this.dom.breedDropdown;
    const allBreeds = BREEDS_DB[this.species];
    
    dropdown.innerHTML = '';
    
    // Filter out already selected breeds
    const filtered = allBreeds.filter(b => {
      const isAlreadySelected = this.selectedBreeds.includes(b.name);
      const matchesQuery = b.name.toLowerCase().includes(query);
      return !isAlreadySelected && matchesQuery;
    });

    if (filtered.length === 0) {
      dropdown.style.display = 'none';
      return;
    }

    filtered.forEach(breed => {
      const opt = document.createElement('div');
      opt.className = 'autocomplete-option';
      opt.innerText = breed.name;
      opt.onclick = () => {
        this.addBreed(breed.name);
        dropdown.style.display = 'none';
      };
      dropdown.appendChild(opt);
    });

    dropdown.style.display = 'block';
  }

  addBreed(breedName) {
    if (!this.selectedBreeds.includes(breedName)) {
      this.selectedBreeds.push(breedName);
      this.dom.breedSearch.value = '';
      this.updateSelectedBreedTags();
      this.updateWeightSuggestion();
      this.saveToLocalStorage();
    }
  }

  removeBreed(breedName) {
    this.selectedBreeds = this.selectedBreeds.filter(b => b !== breedName);
    this.updateSelectedBreedTags();
    this.updateWeightSuggestion();
    this.saveToLocalStorage();
  }

  updateSelectedBreedTags() {
    const container = this.dom.breedTags;
    // Remove all old tag elements except the input
    const tagElements = container.querySelectorAll('.tag');
    tagElements.forEach(el => el.remove());

    this.selectedBreeds.forEach(breedName => {
      const tag = document.createElement('div');
      tag.className = 'tag';
      tag.innerHTML = `
        <span>${breedName}</span>
        <span class="tag-remove">&times;</span>
      `;
      tag.querySelector('.tag-remove').onclick = () => this.removeBreed(breedName);
      // Insert tag before the text input box
      container.insertBefore(tag, this.dom.breedSearch);
    });
  }

  // Propose ideal weights and compute adjustments based on selected breeds
  updateWeightSuggestion() {
    const count = this.selectedBreeds.length;
    const speciesBreeds = BREEDS_DB[this.species];
    
    if (count === 0) {
      this.dom.breedWeightSuggestion.innerText = '';
      return;
    }

    let minSum = 0;
    let maxSum = 0;
    let validCount = 0;

    this.selectedBreeds.forEach(bName => {
      const breed = speciesBreeds.find(b => b.name === bName);
      if (breed && breed.minWt !== null) {
        minSum += breed.minWt;
        maxSum += breed.maxWt;
        validCount++;
      }
    });

    if (validCount > 0) {
      let avgMin = minSum / validCount;
      let avgMax = maxSum / validCount;
      
      // Convert to imperial if needed
      let displayMin = this.kgToUserWeight(avgMin);
      let displayMax = this.kgToUserWeight(avgMax);
      const unit = this.unitSystem === 'metric' ? 'kg' : 'lbs';

      this.dom.breedWeightSuggestion.innerHTML = `
        Recommended ideal weight range for this breed: 
        <strong>${displayMin.toFixed(1)} - ${displayMax.toFixed(1)} ${unit}</strong>.
      `;
      
      // If we are initialized, let's suggest the middle of the range as the target ideal weight
      if (this.isInitialized) {
        const midWeight = (displayMin + displayMax) / 2;
        this.dom.idealWeight.value = Math.round(midWeight * 10) / 10;
        this.idealWeight = Math.round(midWeight * 10) / 10;
      }
    } else {
      this.dom.breedWeightSuggestion.innerText = '';
    }
  }

  setSpecies(sp) {
    const prevSpecies = this.species;
    this.species = sp;
    
    // Toggle active species card
    document.getElementById('card-species-dog').classList.toggle('selected', sp === 'dog');
    document.getElementById('card-species-cat').classList.toggle('selected', sp === 'cat');
    document.getElementById('radio-dog').checked = sp === 'dog';
    document.getElementById('radio-cat').checked = sp === 'cat';
    
    // Reset selected breeds since they are species specific (only if species changed during active use)
    if (prevSpecies !== sp && this.isInitialized) {
      this.selectedBreeds = [];
      this.updateSelectedBreedTags();
      this.updateWeightSuggestion();
      this.saveToLocalStorage();
    }
  }

  setSpayed(val) {
    this.isSpayed = val;
    document.getElementById('btn-spayed-yes').classList.toggle('active', val);
    document.getElementById('btn-spayed-no').classList.toggle('active', !val);
    this.saveToLocalStorage();
  }

  setActivity(level) {
    this.activityLevel = level;
    ['normal', 'low', 'high', 'working'].forEach(l => {
      document.getElementById(`card-activity-${l}`).classList.toggle('selected', l === level);
      document.getElementById(`radio-act-${l}`).checked = l === level;
    });
    this.saveToLocalStorage();
  }

  // 6. Weight Goals & BCS Slider
  renderBcsVisualizer() {
    const container = this.dom.bcsNodesContainer;
    container.innerHTML = '';
    
    for (let i = 1; i <= 9; i++) {
      const node = document.createElement('div');
      node.className = `bcs-node`;
      
      let ratingClass = BCS_DETAILS[i].rating;
      node.classList.add(ratingClass);
      if (i === this.bcs) node.classList.add('active');
      
      node.innerHTML = `
        <div class="node-num">${i}</div>
        <div class="node-label">${ratingClass}</div>
      `;
      node.onclick = () => {
        this.dom.bcsSlider.value = i;
        this.onBcsSliderChanged(i);
      };
      container.appendChild(node);
    }
  }

  onBcsSliderChanged(val) {
    const bcsVal = parseInt(val);
    this.bcs = bcsVal;
    this.updateBcsUI(bcsVal);
    
    // Auto-recommend Ideal Target Weight based on BCS and current weight
    // Standard rule: each point above 5 represents approx 10% overweight (so divide current weight by 1 + (BCS - 5)*0.1)
    // each point below 5 represents approx 8% underweight.
    const currentWeightVal = parseFloat(this.dom.currentWeight.value) || 10;
    let recommendedIdeal = currentWeightVal;
    
    if (bcsVal > 5) {
      const excessMultiplier = 1.0 + (bcsVal - 5) * 0.10;
      recommendedIdeal = currentWeightVal / excessMultiplier;
      this.setWeightGoal('loss');
    } else if (bcsVal < 5) {
      const deficitMultiplier = 1.0 + (bcsVal - 5) * 0.08;
      recommendedIdeal = currentWeightVal / deficitMultiplier;
      this.setWeightGoal('gain');
    } else {
      this.setWeightGoal('maintain');
    }
    
    this.idealWeight = Math.round(recommendedIdeal * 10) / 10;
    this.dom.idealWeight.value = this.idealWeight;
    
    this.saveToLocalStorage();
  }

  onWeightInputChanged() {
    this.currentWeight = Math.max(0.1, parseFloat(this.dom.currentWeight.value) || 0);
    // Recalculate BCS recommendations based on new current weight
    this.onBcsSliderChanged(this.dom.bcsSlider.value);
  }

  updateBcsUI(bcsVal) {
    const details = BCS_DETAILS[bcsVal];
    
    // Toggle active node class
    const nodes = this.dom.bcsNodesContainer.children;
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].classList.toggle('active', i + 1 === bcsVal);
    }

    // Update details card
    this.dom.bcsDescTitle.innerText = details.title;
    this.dom.bcsDescText.innerText = details.text;
    
    // Update card image dynamically
    const imgEl = document.getElementById('bcs-desc-img');
    if (imgEl) {
      imgEl.src = `bcs_${bcsVal}.png`;
    }
    
    // Update card styling border colors
    this.dom.bcsDescCard.className = `bcs-description-card ${details.rating}`;
  }

  setWeightGoal(goal) {
    this.weightGoal = goal;
    ['maintain', 'loss', 'gain'].forEach(g => {
      document.getElementById(`btn-goal-${g}`).classList.toggle('active', g === goal);
    });
    this.saveToLocalStorage();
  }

  // 7. Food Modes & Recipe Builder
  onBatchPeriodChanged(val) {
    this.batchPeriod = val;
    if (val === 'daily') {
      this.batchDays = 1;
      this.dom.batchDaysInputContainer.style.display = 'none';
    } else if (val === 'weekly') {
      this.batchDays = 7;
      this.dom.batchDaysInputContainer.style.display = 'none';
    } else { // 'custom'
      this.batchDays = parseInt(this.dom.batchDaysInput.value) || 24;
      this.dom.batchDaysInputContainer.style.display = 'flex';
    }
    
    this.updateFoodNote();
    this.updateRecipeTotals();
    this.calculateResults();
    this.saveToLocalStorage();
  }

  onBatchDaysInputChanged(val) {
    let days = parseInt(val);
    if (isNaN(days) || days < 1) days = 1;
    this.batchDays = days;
    
    this.updateFoodNote();
    this.updateRecipeTotals();
    this.calculateResults();
    this.saveToLocalStorage();
  }

  updateFoodNote() {
    if (this.batchDays === 1) {
      this.dom.foodNoteText.innerHTML = `Note: Calculations are set for a single-day (daily) feeding regimen.`;
    } else {
      this.dom.foodNoteText.innerHTML = `Note: Calculations are set for a <strong>${this.batchDays}-day</strong> batch/feeding period.`;
    }
  }

  setFoodMode(mode) {
    const prevMode = this.foodMode;
    this.foodMode = mode;
    
    document.getElementById('btn-food-commercial').classList.toggle('active', mode === 'commercial');
    document.getElementById('btn-food-fresh').classList.toggle('active', mode === 'fresh');
    
    document.getElementById('panel-food-commercial').classList.toggle('active', mode === 'commercial');
    document.getElementById('panel-food-fresh').classList.toggle('active', mode === 'fresh');
    
    if (prevMode !== mode && this.isInitialized) {
      this.saveToLocalStorage();
    }
  }

  onCommTypeChanged(val) {
    this.commType = val;
    // Auto-update calorie density placeholder and defaults if typical for dry vs wet
    if (val === 'wet') {
      if (this.dom.commFoodKcal.value === '3500') {
        this.dom.commFoodKcal.value = '1000';
        this.commKcal = 1000;
      }
    } else {
      if (this.dom.commFoodKcal.value === '1000') {
        this.dom.commFoodKcal.value = '3500';
        this.commKcal = 3500;
      }
    }
    this.calculateResults();
    this.saveToLocalStorage();
  }

  onCommAnalysisInputChanged() {
    this.commProt = this.dom.commProt.value !== '' ? (parseFloat(this.dom.commProt.value) || 0) : null;
    this.commFat = this.dom.commFat.value !== '' ? (parseFloat(this.dom.commFat.value) || 0) : null;
    this.commFiber = this.dom.commFiber.value !== '' ? (parseFloat(this.dom.commFiber.value) || 0) : null;
    this.commMoist = this.dom.commMoist.value !== '' ? (parseFloat(this.dom.commMoist.value) || 0) : null;
    this.commCa = this.dom.commCa.value !== '' ? (parseFloat(this.dom.commCa.value) || 0) : null;
    this.commP = this.dom.commP.value !== '' ? (parseFloat(this.dom.commP.value) || 0) : null;
    this.calculateResults();
    this.saveToLocalStorage();
  }

  populateIngredientsDropdown() {
    const select = this.dom.recipeIngredientSelect;
    select.innerHTML = '';
    
    // Group options by categories
    const categories = {};
    for (const key in INGREDIENTS_DB) {
      const ing = INGREDIENTS_DB[key];
      if (!categories[ing.category]) categories[ing.category] = [];
      categories[ing.category].push({ id: key, ...ing });
    }

    for (const cat in categories) {
      const grp = document.createElement('optgroup');
      grp.label = cat;
      
      categories[cat].forEach(ing => {
        const opt = document.createElement('option');
        opt.value = ing.id;
        opt.innerText = `${ing.name} (${ing.kcal} kcal/100g)`;
        grp.appendChild(opt);
      });
      select.appendChild(grp);
    }
  }

  addRecipeIngredient() {
    const id = this.dom.recipeIngredientSelect.value;
    if (!id) return;
    
    // Avoid duplicates in builder
    const alreadyExists = this.recipeIngredients.some(item => item.id === id);
    if (alreadyExists) {
      alert('This ingredient is already in the recipe. Adjust its weight instead.');
      return;
    }

    this.recipeIngredients.unshift({ id: id, amount: 100, unit: 'g' });
    this.renderRecipeRows();
    this.updateRecipeTotals();
    this.saveToLocalStorage();
  }

  removeRecipeIngredient(id) {
    this.recipeIngredients = this.recipeIngredients.filter(item => item.id !== id);
    this.renderRecipeRows();
    this.updateRecipeTotals();
    this.saveToLocalStorage();
  }

  onRecipeWeightInputChanged(id, val) {
    const num = parseFloat(val) || 0;
    const item = this.recipeIngredients.find(i => i.id === id);
    if (item) {
      item.amount = Math.max(0, num);
    }
    this.updateRecipeTotals();
    this.saveToLocalStorage();
  }

  onRecipeIngredientUnitChanged(id, unit) {
    const item = this.recipeIngredients.find(i => i.id === id);
    if (item) {
      const prevUnit = item.unit || (this.unitSystem === 'imperial' ? 'oz' : 'g');
      if (prevUnit !== unit) {
        const currentAmount = item.amount !== undefined ? item.amount : (prevUnit === 'oz' ? item.weightGrams / 28.3495 : item.weightGrams);
        if (unit === 'oz') {
          item.amount = parseFloat((currentAmount / 28.3495).toFixed(2));
        } else {
          item.amount = Math.round(currentAmount * 28.3495);
        }
        item.unit = unit;
      }
    }
    this.renderRecipeRows();
    this.updateRecipeTotals();
    this.calculateResults();
    this.saveToLocalStorage();
  }

  renderRecipeRows() {
    const container = this.dom.recipeRowsContainer;
    container.innerHTML = '';
    
    if (this.recipeIngredients.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; color: var(--text-muted); padding: 2rem; font-size: 0.9rem;">
          No ingredients added yet. Select one above and click '+ Add'.
        </div>
      `;
      return;
    }

    this.recipeIngredients.forEach(item => {
      const ing = INGREDIENTS_DB[item.id];
      if (!ing) return;

      const row = document.createElement('div');
      row.className = 'recipe-row';
      
      const itemUnit = item.unit || (this.unitSystem === 'imperial' ? 'oz' : 'g');
      const itemAmount = item.amount !== undefined ? item.amount : (itemUnit === 'oz' ? item.weightGrams / 28.3495 : item.weightGrams);

      row.innerHTML = `
        <div style="font-weight: 600; font-size: 0.95rem;">${ing.name}</div>
        <div class="weight-input-container">
          <input type="number" min="0" step="any" value="${itemAmount.toFixed(itemAmount % 1 === 0 ? 0 : 1)}" oninput="app.onRecipeWeightInputChanged('${item.id}', this.value)">
          <select class="recipe-unit-select" onchange="app.onRecipeIngredientUnitChanged('${item.id}', this.value)">
            <option value="g" ${itemUnit === 'g' ? 'selected' : ''}>g</option>
            <option value="oz" ${itemUnit === 'oz' ? 'selected' : ''}>oz</option>
          </select>
        </div>
        <button type="button" class="btn-remove" onclick="app.removeRecipeIngredient('${item.id}')" title="Remove ingredient">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
            <line x1="10" y1="11" x2="10" y2="17"/>
            <line x1="14" y1="11" x2="14" y2="17"/>
          </svg>
        </button>
      `;
      container.appendChild(row);
    });
  }

  updateRecipeTotals() {
    let totalWeight = 0;
    let totalKcal = 0;
    let totalProtein = 0;
    let totalFat = 0;
    let totalCarbs = 0;
    let totalWater = 0;

    this.recipeIngredients.forEach(item => {
      const ing = INGREDIENTS_DB[item.id];
      if (ing) {
        const itemUnit = item.unit || (this.unitSystem === 'imperial' ? 'oz' : 'g');
        const itemAmount = item.amount !== undefined ? item.amount : item.weightGrams;
        const grams = itemUnit === 'oz' ? itemAmount * 28.3495 : itemAmount;
        
        totalWeight += grams;
        const factor = grams / 100;
        totalKcal += ing.kcal * factor;
        totalProtein += ing.protein * factor;
        totalFat += ing.fat * factor;
        totalCarbs += ing.carbs * factor;
        totalWater += ing.water * factor;
      }
    });

    if (totalWeight === 0) {
      this.dom.summaryWeight.innerText = '0 g';
      this.dom.summaryKcal.innerText = '0 kcal';
      this.dom.summaryDensity.innerText = '0 kcal/g';
      this.dom.summaryWater.innerText = '0%';
      
      const dailyMer = this.mer || 0;
      const targetKcal = dailyMer * this.batchDays;
      this.dom.summaryTargetLbl.innerText = `Target (${this.batchDays} Day${this.batchDays > 1 ? 's' : ''})`;
      this.dom.summaryTargetKcal.innerText = `${Math.round(targetKcal)} kcal`;
      this.dom.summaryMatchPct.innerText = '0%';
      this.dom.summaryMatchPct.style.color = '';
      
      this.updateMacroChart(0, 0, 0);
      return;
    }

    const densityKcalPerGram = totalKcal / totalWeight;
    const waterPct = (totalWater / totalWeight) * 100;

    // Display summary metrics based on unit system
    if (this.unitSystem === 'metric') {
      this.dom.summaryWeight.innerText = `${Math.round(totalWeight)} g`;
      this.dom.summaryDensity.innerText = `${Math.round(densityKcalPerGram * 100)} kcal / 100g`;
    } else {
      const weightOz = totalWeight / 28.3495;
      this.dom.summaryWeight.innerText = `${weightOz.toFixed(1)} oz`;
      const densityKcalPerOz = densityKcalPerGram * 28.3495;
      this.dom.summaryDensity.innerText = `${Math.round(densityKcalPerOz)} kcal / oz`;
    }

    this.dom.summaryKcal.innerText = `${Math.round(totalKcal)} kcal`;
    this.dom.summaryWater.innerText = `${Math.round(waterPct)}%`;

    // Calculate MER-based batch target
    const dailyMer = this.mer || 0;
    const targetKcal = dailyMer * this.batchDays;
    this.dom.summaryTargetLbl.innerText = `Target (${this.batchDays} Day${this.batchDays > 1 ? 's' : ''})`;
    this.dom.summaryTargetKcal.innerText = `${Math.round(targetKcal)} kcal`;
    
    if (targetKcal > 0) {
      const matchPct = Math.round((totalKcal / targetKcal) * 100);
      this.dom.summaryMatchPct.innerText = `${matchPct}%`;
      if (matchPct >= 95 && matchPct <= 105) {
        this.dom.summaryMatchPct.style.color = 'var(--primary)';
      } else if (matchPct > 105) {
        this.dom.summaryMatchPct.style.color = 'var(--warning)';
      } else {
        this.dom.summaryMatchPct.style.color = 'var(--secondary)';
      }
    } else {
      this.dom.summaryMatchPct.innerText = '0%';
      this.dom.summaryMatchPct.style.color = '';
    }

    // Compute Macro energy contribution using Modified Atwater factors:
    // Protein = 3.5 kcal/g, Fat = 8.5 kcal/g, Carbs = 3.5 kcal/g
    const proteinKcal = totalProtein * 3.5;
    const fatKcal = totalFat * 8.5;
    const carbsKcal = totalCarbs * 3.5;
    const totalMacroKcal = proteinKcal + fatKcal + carbsKcal;

    if (totalMacroKcal > 0) {
      const proteinPct = Math.round((proteinKcal / totalMacroKcal) * 100);
      const fatPct = Math.round((fatKcal / totalMacroKcal) * 100);
      const carbsPct = 100 - proteinPct - fatPct; // Ensure they sum to exactly 100%
      this.updateMacroChart(proteinPct, fatPct, carbsPct);
    } else {
      this.updateMacroChart(0, 0, 0);
    }
  }

  updateMacroChart(protein, fat, carbs) {
    this.dom.macroBarProtein.style.width = `${protein}%`;
    this.dom.macroBarFat.style.width = `${fat}%`;
    this.dom.macroBarCarbs.style.width = `${carbs}%`;

    this.dom.macroValProtein.innerText = protein;
    this.dom.macroValFat.innerText = fat;
    this.dom.macroValCarbs.innerText = carbs;
  }

  // 8. Calorie & Nutrition Equations (The Math Engine)
  calculateResults() {
    const idealWeightKg = this.getWeightInKg(this.idealWeight);
    const currentWeightKg = this.getWeightInKg(this.currentWeight);
    
    // Step A: RER (Resting Energy Requirement)
    // Formula: RER = 70 * (idealWeightKg ^ 0.75)
    // Professional nutritionists always base weight loss / gain calculations on target IDEAL weight.
    const rer = 70 * Math.pow(idealWeightKg, 0.75);
    
    // Step B: Breed adjustments (Average metabolic factor of mixed breeds)
    let breedAdjustSum = 0;
    let breedCount = this.selectedBreeds.length;
    let breedNameList = 'Mixed Breed';
    
    if (breedCount > 0) {
      breedNameList = this.selectedBreeds.join(' + ');
      this.selectedBreeds.forEach(bName => {
        const breed = BREEDS_DB[this.species].find(b => b.name === bName);
        if (breed) {
          breedAdjustSum += breed.adjustment;
        } else {
          breedAdjustSum += 1.0;
        }
      });
    } else {
      breedAdjustSum = 1.0;
      breedCount = 1;
    }
    
    const avgBreedMultiplier = breedAdjustSum / breedCount;

    // Step C: Life Stage & Activity Base Factors
    let lifeStageFactor = 1.0;
    let stageLabel = 'Adult';

    if (this.species === 'dog') {
      const isPuppy = this.ageYears === 0;
      if (isPuppy) {
        lifeStageFactor = 2.0;
        stageLabel = 'Puppy (< 1 year)';
      } else if (this.ageYears >= 8) {
        lifeStageFactor = 1.2;
        stageLabel = 'Senior Adult';
      } else {
        // Adult Dog Factors
        if (this.activityLevel === 'low') {
          lifeStageFactor = 1.2;
          stageLabel = 'Inactive Adult';
        } else if (this.activityLevel === 'high') {
          lifeStageFactor = 2.0;
          stageLabel = 'Active Adult';
        } else if (this.activityLevel === 'working') {
          lifeStageFactor = 3.0; // high athletic factor
          stageLabel = 'Working Athlete';
        } else {
          // Normal adult dog
          lifeStageFactor = this.isSpayed ? 1.6 : 1.8;
          stageLabel = this.isSpayed ? 'Neutered Adult' : 'Intact Adult';
        }
      }
    } else {
      // Cat Factors
      const isKitten = this.ageYears === 0;
      if (isKitten) {
        lifeStageFactor = 2.0;
        stageLabel = 'Kitten (< 1 year)';
      } else if (this.ageYears >= 10) {
        lifeStageFactor = 1.1;
        stageLabel = 'Senior Adult';
      } else {
        // Adult Cat Factors
        if (this.activityLevel === 'low') {
          lifeStageFactor = 1.0;
          stageLabel = 'Inactive Adult';
        } else if (this.activityLevel === 'high') {
          lifeStageFactor = 1.6;
          stageLabel = 'Active Adult';
        } else {
          lifeStageFactor = this.isSpayed ? 1.2 : 1.4;
          stageLabel = this.isSpayed ? 'Neutered Adult' : 'Intact Adult';
        }
      }
    }

    // Step D: Weight Goal adjustments
    let goalFactor = 1.0;
    if (this.weightGoal === 'loss') {
      goalFactor = (this.species === 'dog') ? 0.8 : 0.75; // Stricter calorie restriction for cats
    } else if (this.weightGoal === 'gain') {
      goalFactor = 1.25;
    }

    // Daily Calorie Target (MER)
    // Formula: MER = RER * lifeStageFactor * avgBreedMultiplier * goalFactor
    const mer = rer * lifeStageFactor * avgBreedMultiplier * goalFactor;
    this.mer = mer;

    // Step E: Output Results
    this.dom.resRer.innerText = Math.round(rer);
    this.dom.resMer.innerText = Math.round(mer);
    this.dom.resMultiplier.innerText = `${avgBreedMultiplier.toFixed(2)}x`;
    this.dom.resStatus.innerText = `${stageLabel} (${this.weightGoal === 'maintain' ? 'Maintain' : this.weightGoal === 'loss' ? 'Weight Loss' : 'Weight Gain'})`;
    
    // Always refresh recipe totals on result recalculations to sync MER targets
    if (this.isInitialized) {
      this.updateRecipeTotals();
    }

    // Calculate Food Quantity
    let dailyFoodQty = 0; // grams
    let finalFeedStr = '';
    let subtextStr = '';

    if (this.foodMode === 'commercial') {
      // Commercial Diet calculation
      let kcalPerGram = 0;
      if (this.commKcalUnit === 'kg') {
        kcalPerGram = this.commKcal / 1000;
      } else if (this.commKcalUnit === '100g') {
        kcalPerGram = this.commKcal / 100;
      } else { // 'cup'
        kcalPerGram = this.commKcal / this.commCupWeight;
      }

      dailyFoodQty = mer / kcalPerGram;
      
      const dailyCups = mer / (this.commKcalUnit === 'cup' ? this.commKcal : (kcalPerGram * this.commCupWeight));

      if (this.unitSystem === 'metric') {
        finalFeedStr = `${Math.round(dailyFoodQty)} grams per day`;
        subtextStr = `Equivalent to approximately <strong>${dailyCups.toFixed(1)} cups</strong> of commercial food per day.`;
        if (this.batchDays > 1) {
          const totalWeightG = dailyFoodQty * this.batchDays;
          const totalCups = dailyCups * this.batchDays;
          subtextStr += `<br><br>For your <strong>${this.batchDays}-day</strong> batch, you will need a total of <strong>${Math.round(totalWeightG)}g</strong> (approx. <strong>${totalCups.toFixed(1)} cups</strong>).`;
        }
      } else {
        const dailyOz = dailyFoodQty / 28.3495;
        finalFeedStr = `${dailyOz.toFixed(1)} ounces per day`;
        subtextStr = `Equivalent to approximately <strong>${dailyCups.toFixed(1)} cups</strong> of commercial food per day.`;
        if (this.batchDays > 1) {
          const totalWeightOz = (dailyFoodQty * this.batchDays) / 28.3495;
          const totalCups = dailyCups * this.batchDays;
          subtextStr += `<br><br>For your <strong>${this.batchDays}-day</strong> batch, you will need a total of <strong>${totalWeightOz.toFixed(1)} oz</strong> (approx. <strong>${totalCups.toFixed(1)} cups</strong>).`;
        }
      }

      // Treat box logic
      this.dom.resTreatsBox.style.display = 'block';
      const maxTreatKcal = Math.round(mer * (this.treatPct / 100));
      const maxTreatWeightG = maxTreatKcal / kcalPerGram;
      
      this.dom.resTreatsKcal.innerText = maxTreatKcal;
      if (this.unitSystem === 'metric') {
        this.dom.resTreatsWeight.innerText = `${Math.round(maxTreatWeightG)}g`;
      } else {
        const maxTreatWeightOz = maxTreatWeightG / 28.3495;
        this.dom.resTreatsWeight.innerText = `${maxTreatWeightOz.toFixed(1)} oz`;
      }

    } else {
      // Homemade Fresh Diet calculation
      this.dom.resTreatsBox.style.display = 'none';
      
      // Calculate recipe calorie density
      let totalRecipeWeight = 0;
      let totalRecipeKcal = 0;
      
      this.recipeIngredients.forEach(item => {
        const ing = INGREDIENTS_DB[item.id];
        if (ing) {
          const itemUnit = item.unit || (this.unitSystem === 'imperial' ? 'oz' : 'g');
          const itemAmount = item.amount !== undefined ? item.amount : item.weightGrams;
          const grams = itemUnit === 'oz' ? itemAmount * 28.3495 : itemAmount;
          
          totalRecipeWeight += grams;
          totalRecipeKcal += ing.kcal * (grams / 100);
        }
      });

      const kcalPerGram = totalRecipeWeight > 0 ? (totalRecipeKcal / totalRecipeWeight) : 0;
      
      if (kcalPerGram > 0) {
        dailyFoodQty = mer / kcalPerGram;
      } else {
        dailyFoodQty = 0;
      }

      if (this.unitSystem === 'metric') {
        finalFeedStr = `${Math.round(dailyFoodQty)} grams per day`;
        subtextStr = `Prepare and portion out exactly <strong>${Math.round(dailyFoodQty)}g</strong> of this fresh blend daily.`;
        if (this.batchDays > 1) {
          const targetWeightG = dailyFoodQty * this.batchDays;
          const daysBatchLasts = totalRecipeWeight > 0 ? (totalRecipeKcal / mer) : 0;
          subtextStr += `<br><br>Your custom recipe has a total batch weight of <strong>${Math.round(totalRecipeWeight)}g</strong> providing <strong>${Math.round(totalRecipeKcal)} kcal</strong>. This batch will feed your pet for approximately <strong>${daysBatchLasts.toFixed(1)} days</strong> (daily portion: <strong>${Math.round(dailyFoodQty)}g</strong>).<br><br>To make a batch that lasts exactly <strong>${this.batchDays} days</strong>, the total batch weight should be <strong>${Math.round(targetWeightG)}g</strong>.`;
        }
      } else {
        const dailyOz = dailyFoodQty / 28.3495;
        finalFeedStr = `${dailyOz.toFixed(1)} ounces per day`;
        subtextStr = `Prepare and portion out exactly <strong>${dailyOz.toFixed(1)} oz</strong> of this fresh blend daily.`;
        if (this.batchDays > 1) {
          const targetWeightOz = (dailyFoodQty * this.batchDays) / 28.3495;
          const totalRecipeWeightOz = totalRecipeWeight / 28.3495;
          const daysBatchLasts = totalRecipeWeight > 0 ? (totalRecipeKcal / mer) : 0;
          subtextStr += `<br><br>Your custom recipe has a total batch weight of <strong>${totalRecipeWeightOz.toFixed(1)} oz</strong> providing <strong>${Math.round(totalRecipeKcal)} kcal</strong>. This batch will feed your pet for approximately <strong>${daysBatchLasts.toFixed(1)} days</strong> (daily portion: <strong>${dailyOz.toFixed(1)} oz</strong>).<br><br>To make a batch that lasts exactly <strong>${this.batchDays} days</strong>, the total batch weight should be <strong>${targetWeightOz.toFixed(1)} oz</strong>.`;
        }
      }
    }

    this.dom.resAmount.innerText = finalFeedStr;
    this.dom.resAmountDesc.innerHTML = subtextStr;

    // Sidebar Summary profile updates
    this.dom.resPetProfileTitle.innerText = `${this.petName}'s Profile`;
    this.dom.resPetSpecies.innerText = this.species === 'dog' ? 'Dog 🐶' : 'Cat 🐱';
    this.dom.resPetBreed.innerText = breedNameList;
    this.dom.resPetAge.innerText = `${this.ageYears}y (${stageLabel})`;
    
    const wUnit = this.unitSystem === 'metric' ? 'kg' : 'lbs';
    this.dom.resPetWeight.innerText = `${this.currentWeight} ${wUnit}`;
    this.dom.resPetIdeal.innerText = `${this.idealWeight} ${wUnit}`;
    
    const bcsDetails = BCS_DETAILS[this.bcs];
    this.dom.resPetBcs.innerText = `${this.bcs} / ${bcsDetails.rating.toUpperCase()}`;

    // Calculate and render nutrition facts
    const facts = this.calculateNutritionFacts(dailyFoodQty);
    this.renderNutritionFacts(facts);

    // Build the Checklist of nutritionist advice
    this.generateGuidelinesChecklist(mer);
  }

  calculateNutritionFacts(dailyFoodQty) {
    let proteinG = 0;
    let fatG = 0;
    let fiberG = 0;
    let waterG = 0;
    let carbsG = 0;
    let calciumMg = 0;
    let phosphorusMg = 0;

    if (this.foodMode === 'commercial') {
      // Commercial Mode
      const isDry = this.commType === 'dry';
      
      const pPct = this.commProt !== null ? this.commProt : (this.species === 'dog' ? 26 : 34);
      const fPct = this.commFat !== null ? this.commFat : (this.species === 'dog' ? 15 : 16);
      const fibPct = this.commFiber !== null ? this.commFiber : 4.0;
      const mPct = this.commMoist !== null ? this.commMoist : (isDry ? 10 : 78);
      const caPct = this.commCa !== null ? this.commCa : (this.species === 'dog' ? 1.2 : 1.0);
      const pPlPercent = this.commP !== null ? this.commP : (this.species === 'dog' ? 0.9 : 0.8);

      proteinG = (pPct / 100) * dailyFoodQty;
      fatG = (fPct / 100) * dailyFoodQty;
      fiberG = (fibPct / 100) * dailyFoodQty;
      waterG = (mPct / 100) * dailyFoodQty;
      calciumMg = (caPct / 100) * dailyFoodQty * 1000;
      phosphorusMg = (pPlPercent / 100) * dailyFoodQty * 1000;

      // Carbohydrates by difference (NFE)
      const ashPct = isDry ? 7.0 : 2.5;
      const carbsPct = Math.max(0, 100 - (pPct + fPct + fibPct + mPct + ashPct));
      carbsG = (carbsPct / 100) * dailyFoodQty;

    } else {
      // Fresh Mode
      let totalRecipeWeight = 0;
      let totalProtBatch = 0;
      let totalFatBatch = 0;
      let totalCarbsBatch = 0;
      let totalWaterBatch = 0;
      let totalCaBatch = 0;
      let totalPBatch = 0;

      this.recipeIngredients.forEach(item => {
        const ing = INGREDIENTS_DB[item.id];
        if (ing) {
          const itemUnit = item.unit || (this.unitSystem === 'imperial' ? 'oz' : 'g');
          const itemAmount = item.amount !== undefined ? item.amount : item.weightGrams;
          const grams = itemUnit === 'oz' ? itemAmount * 28.3495 : itemAmount;
          
          totalRecipeWeight += grams;
          const factor = grams / 100;
          totalProtBatch += ing.protein * factor;
          totalFatBatch += ing.fat * factor;
          totalCarbsBatch += ing.carbs * factor;
          totalWaterBatch += ing.water * factor;
          totalCaBatch += (ing.calcium || 0) * factor;
          totalPBatch += (ing.phosphorus || 0) * factor;
        }
      });

      const scaleRatio = totalRecipeWeight > 0 ? (dailyFoodQty / totalRecipeWeight) : 0;
      
      proteinG = totalProtBatch * scaleRatio;
      fatG = totalFatBatch * scaleRatio;
      carbsG = totalCarbsBatch * scaleRatio;
      waterG = totalWaterBatch * scaleRatio;
      calciumMg = totalCaBatch * scaleRatio;
      phosphorusMg = totalPBatch * scaleRatio;
      fiberG = dailyFoodQty * 0.015; // Estimate fiber
    }

    const dryMatterG = Math.max(0.1, dailyFoodQty - waterG);
    const protDmPct = (proteinG / dryMatterG) * 100;
    const fatDmPct = (fatG / dryMatterG) * 100;
    const carbDmPct = (carbsG / dryMatterG) * 100;
    const fiberDmPct = (fiberG / dryMatterG) * 100;
    const caDmPct = (calciumMg / 1000 / dryMatterG) * 100;
    const pDmPct = (phosphorusMg / 1000 / dryMatterG) * 100;

    const protKcal = proteinG * 3.5;
    const fatKcal = fatG * 8.5;
    const carbKcal = carbsG * 3.5;
    const totalKcalCalculated = Math.max(1, protKcal + fatKcal + carbKcal);

    const protKcalPct = Math.round((protKcal / totalKcalCalculated) * 100);
    const fatKcalPct = Math.round((fatKcal / totalKcalCalculated) * 100);
    const carbKcalPct = Math.max(0, 100 - (protKcalPct + fatKcalPct));

    const capRatio = phosphorusMg > 0 ? (calciumMg / phosphorusMg) : 0;

    return {
      dailyFoodQty,
      proteinG,
      protDmPct,
      fatG,
      fatDmPct,
      carbsG,
      carbDmPct,
      waterG,
      waterDmPct: (waterG / dailyFoodQty) * 100,
      fiberG,
      fiberDmPct,
      calciumMg,
      caDmPct,
      phosphorusMg,
      pDmPct,
      capRatio,
      protKcalPct,
      fatKcalPct,
      carbKcalPct
    };
  }

  getRecommendedTargets() {
    const isPuppyKitten = this.ageYears === 0;
    const isCat = this.species === 'cat';
    
    if (isCat) {
      if (isPuppyKitten) { // Kitten
        return {
          proteinStr: 'Min 30.0%',
          fatStr: 'Min 9.0%',
          carbStr: '0% - 15%',
          waterStr: this.foodMode === 'commercial' && this.commType === 'dry' ? '10.0% max' : '70.0% - 82.0%',
          fiberStr: '2.0% - 5.0%',
          caStr: '1.0% - 1.6%',
          pStr: '0.8% - 1.4%',
          protKcalPct: 40,
          fatKcalPct: 45,
          carbKcalPct: 15
        };
      } else { // Adult Cat
        return {
          proteinStr: 'Min 26.0%',
          fatStr: 'Min 9.0%',
          carbStr: '0% - 20%',
          waterStr: this.foodMode === 'commercial' && this.commType === 'dry' ? '10.0% max' : '70.0% - 82.0%',
          fiberStr: '2.0% - 5.0%',
          caStr: '0.6% - 1.5%',
          pStr: '0.5% - 1.4%',
          protKcalPct: 35,
          fatKcalPct: 45,
          carbKcalPct: 20
        };
      }
    } else {
      if (isPuppyKitten) { // Puppy
        return {
          proteinStr: 'Min 22.5%',
          fatStr: 'Min 8.5%',
          carbStr: '30.0% - 50.0%',
          waterStr: this.foodMode === 'commercial' && this.commType === 'dry' ? '10.0% max' : '70.0% - 80.0%',
          fiberStr: '2.0% - 5.0%',
          caStr: '1.2% - 1.8%',
          pStr: '1.0% - 1.6%',
          protKcalPct: 28,
          fatKcalPct: 32,
          carbKcalPct: 40
        };
      } else { // Adult Dog
        return {
          proteinStr: 'Min 18.0%',
          fatStr: 'Min 5.5%',
          carbStr: '30.0% - 50.0%',
          waterStr: this.foodMode === 'commercial' && this.commType === 'dry' ? '10.0% max' : '70.0% - 80.0%',
          fiberStr: '2.0% - 5.0%',
          caStr: '0.5% - 1.8%',
          pStr: '0.4% - 1.6%',
          protKcalPct: 25,
          fatKcalPct: 30,
          carbKcalPct: 45
        };
      }
    }
  }

  renderNutritionFacts(facts) {
    if (!facts) return;

    // Get guidelines
    const targets = this.getRecommendedTargets();

    const portionStr = this.unitSystem === 'metric' 
      ? `Daily Portion: ${Math.round(facts.dailyFoodQty)}g` 
      : `Daily Portion: ${(facts.dailyFoodQty / 28.3495).toFixed(1)} oz (${Math.round(facts.dailyFoodQty)}g)`;
    document.getElementById('res-nutr-label-portion').innerText = portionStr;

    document.getElementById('res-nutr-prot-wt').innerText = `${facts.proteinG.toFixed(1)}g`;
    document.getElementById('res-nutr-prot-pct').innerText = `${facts.protDmPct.toFixed(1)}%`;
    document.getElementById('res-nutr-prot-target').innerText = targets.proteinStr;

    document.getElementById('res-nutr-fat-wt').innerText = `${facts.fatG.toFixed(1)}g`;
    document.getElementById('res-nutr-fat-pct').innerText = `${facts.fatDmPct.toFixed(1)}%`;
    document.getElementById('res-nutr-fat-target').innerText = targets.fatStr;

    document.getElementById('res-nutr-carb-wt').innerText = `${facts.carbsG.toFixed(1)}g`;
    document.getElementById('res-nutr-carb-pct').innerText = `${facts.carbDmPct.toFixed(1)}%`;
    document.getElementById('res-nutr-carb-target').innerText = targets.carbStr;

    document.getElementById('res-nutr-water-wt').innerText = `${facts.waterG.toFixed(1)}g`;
    document.getElementById('res-nutr-water-pct').innerText = `${facts.waterDmPct.toFixed(1)}%`;
    document.getElementById('res-nutr-water-target').innerText = targets.waterStr;

    document.getElementById('res-nutr-fiber-wt').innerText = `${facts.fiberG.toFixed(1)}g`;
    document.getElementById('res-nutr-fiber-pct').innerText = `${facts.fiberDmPct.toFixed(1)}%`;
    document.getElementById('res-nutr-fiber-target').innerText = targets.fiberStr;

    document.getElementById('res-nutr-ca').innerText = `${Math.round(facts.calciumMg)} mg`;
    document.getElementById('res-nutr-ca-pct').innerText = `${facts.caDmPct.toFixed(2)}%`;
    document.getElementById('res-nutr-ca-target').innerText = targets.caStr;

    document.getElementById('res-nutr-p').innerText = `${Math.round(facts.phosphorusMg)} mg`;
    document.getElementById('res-nutr-p-pct').innerText = `${facts.pDmPct.toFixed(2)}%`;
    document.getElementById('res-nutr-p-target').innerText = targets.pStr;

    const cap = facts.capRatio;
    const ratioEl = document.getElementById('res-nutr-cap-ratio');
    const badgeEl = document.getElementById('res-nutr-cap-badge');
    
    if (facts.calciumMg === 0 && facts.phosphorusMg === 0) {
      ratioEl.innerText = '0.0:1';
      badgeEl.className = 'badge warning';
      badgeEl.innerText = 'Unbalanced';
    } else {
      ratioEl.innerText = `${cap.toFixed(2)}:1`;
      if (cap >= 1.0 && cap <= 2.0) {
        badgeEl.className = 'badge success';
        badgeEl.innerText = 'Balanced';
      } else {
        badgeEl.className = 'badge warning';
        badgeEl.innerText = 'Unbalanced';
      }
    }

    const protPct = facts.protKcalPct;
    const fatPct = facts.fatKcalPct;
    const carbPct = facts.carbKcalPct;

    document.getElementById('res-kcal-split-protein').style.width = `${protPct}%`;
    document.getElementById('res-kcal-split-fat').style.width = `${fatPct}%`;
    document.getElementById('res-kcal-split-carbs').style.width = `${carbPct}%`;

    document.getElementById('res-kcal-split-prot-lbl').innerText = `${protPct}%`;
    document.getElementById('res-kcal-split-fat-lbl').innerText = `${fatPct}%`;
    document.getElementById('res-kcal-split-carbs-lbl').innerText = `${carbPct}%`;

    // Recommended Target Splits
    const tProt = targets.protKcalPct;
    const tFat = targets.fatKcalPct;
    const tCarb = targets.carbKcalPct;

    document.getElementById('res-kcal-target-protein').style.width = `${tProt}%`;
    document.getElementById('res-kcal-target-fat').style.width = `${tFat}%`;
    document.getElementById('res-kcal-target-carbs').style.width = `${tCarb}%`;

    document.getElementById('res-kcal-target-prot-lbl').innerText = `${tProt}%`;
    document.getElementById('res-kcal-target-fat-lbl').innerText = `${tFat}%`;
    document.getElementById('res-kcal-target-carbs-lbl').innerText = `${tCarb}%`;
  }

  generateGuidelinesChecklist(merCalories) {
    const container = this.dom.resChecklistContainer;
    container.innerHTML = '';
    
    const notes = [];

    // Breed classification definitions
    const brachycephalic = ['French Bulldog', 'Pug', 'Shih Tzu', 'Bulldog', 'Boston Terrier', 'Persian Cat'];
    const largeBreeds = ['Labrador Retriever', 'Golden Retriever', 'German Shepherd', 'Rottweiler', 'Bernese Mountain Dog', 'Great Pyrenees', 'Great Dane', 'Cane Corso', 'Mastiff', 'English Springer Spaniel'];
    const toyBreeds = ['Chihuahua', 'Pomeranian', 'Yorkshire Terrier', 'Maltese', 'Havanese', 'Bichon Frise'];
    const workingBreeds = ['Border Collie', 'Siberian Husky', 'Australian Shepherd', 'Belgian Malinois', 'Boxer', 'Doberman Pinscher', 'German Shorthaired Pointer', 'Vizsla', 'Shiba Inu'];

    const isBrachy = this.selectedBreeds.some(b => brachycephalic.includes(b));
    const isLarge = this.selectedBreeds.some(b => largeBreeds.includes(b));
    const isToy = this.selectedBreeds.some(b => toyBreeds.includes(b));
    const isWorking = this.selectedBreeds.some(b => workingBreeds.includes(b));

    // 1. Life Stage specific notes
    const isPuppyKitten = this.ageYears === 0;
    if (isPuppyKitten) {
      if (this.species === 'dog') {
        notes.push({
          type: 'info',
          text: '<strong>Growth Phase:</strong> Puppies require precise Calcium-to-Phosphorus ratios (ideally 1.2:1) to support rapid skeletal growth. Avoid rapid growth rates in large/giant breeds to prevent hip dysplasia.'
        });
      } else {
        notes.push({
          type: 'info',
          text: '<strong>Growth Phase:</strong> Kittens require diet density containing at least 30% protein (dry matter basis) and sufficient amino acids like taurine for healthy retinal and cardiovascular development.'
        });
      }
    } else if (this.ageYears >= 8) {
      notes.push({
        type: 'info',
        text: '<strong>Senior Care:</strong> High-quality, easily digestible proteins are important to prevent muscle wastage (sarcopenia) that is very common in senior pets. Consider joint supplements and renal-friendly diets.'
      });
    }

    // 2. Weight goal & BCS specific notes
    if (this.weightGoal === 'loss') {
      const reduction = Math.round(this.currentWeight - this.idealWeight);
      const wUnit = this.unitSystem === 'metric' ? 'kg' : 'lbs';
      notes.push({
        type: 'warning',
        text: `<strong>Weight Loss Goal:</strong> Target loss is ${reduction} ${wUnit}. Aim for a safe, gradual reduction rate of 1% to 2% of body weight per week. Do not reduce calorie intake below RER without veterinary supervision.`
      });
    } else if (this.weightGoal === 'gain') {
      notes.push({
        type: 'warning',
        text: '<strong>Weight Gain Goal:</strong> Target weight is higher than current. Increase feeding amounts gradually over 2 weeks to avoid gastrointestinal upset. Monitor feces consistency.'
      });
    }

    if (this.bcs >= 7) {
      notes.push({
        type: 'warning',
        text: `<strong>Obesity Metabolic Risk (BCS ${this.bcs}/9):</strong> Excess body fat causes chronic systemic inflammation, increasing the risk of diabetes, osteoarthritis, respiratory stress, and heart strain. Keep food portions tightly controlled.`
      });
    } else if (this.bcs <= 3) {
      notes.push({
        type: 'warning',
        text: `<strong>Undernourishment Alert (BCS ${this.bcs}/9):</strong> Your pet is severely underweight. If this thin condition persists despite adequate caloric intake, consult your vet to rule out thyroid issues, diabetes, or intestinal parasites.`
      });
    }

    if (this.bcs >= 6 && this.species === 'cat') {
      notes.push({
        type: 'warning',
        text: '<strong>Hepatic Lipidosis Risk:</strong> Cats must lose weight very gradually. Rapid starvation can trigger Hepatic Lipidosis (Fatty Liver Disease), which is a life-threatening veterinary emergency.'
      });
    }

    // 3. Species specific notes
    if (this.species === 'cat') {
      notes.push({
        type: 'warning',
        text: '<strong>Taurine & Arginine:</strong> Cats are obligate carnivores. They cannot synthesize taurine or arginine and must obtain them directly from animal tissues (meats/organs).'
      });
    }

    // 4. Breed-specific notes
    if (isBrachy) {
      notes.push({
        type: 'info',
        text: '<strong>Brachycephalic Care:</strong> Flat-faced breeds swallow more air while eating, leading to flatulence and stomach bloat. Consider utilizing a slow-feeder bowl or puzzle toy to slow down their feeding pace.'
      });
      if (this.bcs >= 6) {
        notes.push({
          type: 'warning',
          text: '<strong>Airway & Weight Alert:</strong> Extra weight on a flat-faced breed severely restricts their breathing and causes airway collapse. Maintaining an ideal BCS of 4-5 is absolutely critical for their survival.'
        });
      }
    }

    if (isLarge) {
      notes.push({
        type: 'info',
        text: '<strong>Large Breed Joint Support:</strong> Heavy/giant breeds suffer high joint stress. Add Omega-3 EPA/DHA fatty acids (like high-quality Salmon Oil) and Glucosamine to their daily diet to maintain joint elasticity.'
      });
      notes.push({
        type: 'warning',
        text: '<strong>Bloat (GDV) Warning:</strong> Large, deep-chested breeds are prone to life-threatening stomach torsion (GDV). Split their daily allowance into 2-3 smaller meals, avoid raised feeder bowls, and restrict strenuous exercise for 1 hour after meals.'
      });
    }

    if (isToy) {
      notes.push({
        type: 'info',
        text: '<strong>Toy Breed Metabolic Rate:</strong> Toy breeds have a very high surface-area-to-weight ratio. They burn calories quickly and are prone to dental plaque buildup. Brush teeth regularly and feed small, frequent meals.'
      });
    }

    if (isWorking) {
      notes.push({
        type: 'success',
        text: '<strong>High-Performance Recovery:</strong> Active working breeds require high antioxidants (like fresh blueberries) to clean free radicals post-exercise, and adequate hydration to prevent muscle cramping.'
      });
    }

    // 5. Food type specific notes
    if (this.foodMode === 'fresh') {
      // Calculate Ca:P ratio
      let totalCa = 0;
      let totalP = 0;
      this.recipeIngredients.forEach(item => {
        const ing = INGREDIENTS_DB[item.id];
        if (ing) {
          const itemUnit = item.unit || (this.unitSystem === 'imperial' ? 'oz' : 'g');
          const itemAmount = item.amount !== undefined ? item.amount : item.weightGrams;
          const grams = itemUnit === 'oz' ? itemAmount * 28.3495 : itemAmount;
          const factor = grams / 100;
          totalCa += (ing.calcium || 0) * factor;
          totalP += (ing.phosphorus || 0) * factor;
        }
      });
      const capRatio = totalP > 0 ? (totalCa / totalP) : 0;
      
      if (this.recipeIngredients.length > 0) {
        if (capRatio < 1.0 || capRatio > 2.0) {
          notes.push({
            type: 'warning',
            text: '<strong>Unbalanced Ca:P Ratio (' + (totalP > 0 ? capRatio.toFixed(2) : '0.0') + ':1):</strong> Your fresh recipe has an unbalanced Calcium-to-Phosphorus ratio. Pet diets require a ratio of 1.0:1 to 2.0:1. Add a Calcium Supplement (CaCO3) to offset the high phosphorus in meat.'
          });
        } else {
          notes.push({
            type: 'success',
            text: '<strong>Balanced Ca:P Ratio (' + capRatio.toFixed(2) + ':1):</strong> Excellent! Your fresh recipe Calcium-to-Phosphorus ratio lies within the target range (1.0:1 to 2.0:1).'
          });
        }
      }

      // Calculate fresh food recipe macro ratios validation
      let totalProtein = 0;
      let totalFat = 0;
      let totalCarbs = 0;
      let totalWeight = 0;

      this.recipeIngredients.forEach(item => {
        const ing = INGREDIENTS_DB[item.id];
        if (ing) {
          const itemUnit = item.unit || (this.unitSystem === 'imperial' ? 'oz' : 'g');
          const itemAmount = item.amount !== undefined ? item.amount : item.weightGrams;
          const grams = itemUnit === 'oz' ? itemAmount * 28.3495 : itemAmount;
          
          totalWeight += grams;
          const factor = grams / 100;
          totalProtein += ing.protein * factor;
          totalFat += ing.fat * factor;
          totalCarbs += ing.carbs * factor;
        }
      });

      const proteinKcal = totalProtein * 3.5;
      const fatKcal = totalFat * 8.5;
      const carbsKcal = totalCarbs * 3.5;
      const sumKcal = proteinKcal + fatKcal + carbsKcal;

      if (sumKcal > 0) {
        const pEnergyPct = (proteinKcal / sumKcal) * 100;
        const cEnergyPct = (carbsKcal / sumKcal) * 100;

        if (this.species === 'cat' && cEnergyPct > 20) {
          notes.push({
            type: 'warning',
            text: '<strong>High Carbohydrate Alert:</strong> This recipe has over 20% energy from carbs. Cats have low amylase levels and digest carbohydrate loads poorly.'
          });
        }
        
        if (pEnergyPct < (this.species === 'dog' ? 18 : 26)) {
          notes.push({
            type: 'warning',
            text: '<strong>Low Protein Alert:</strong> This recipe falls below average nutritionist minimum requirements for protein. Add lean meats or eggs.'
          });
        }
      }

      notes.push({
        type: 'success',
        text: '<strong>Vitamins & Trace Elements:</strong> Organ meats (like liver) provide vital Vitamin A, copper, and B vitamins. Supplement with kelp or iodine, and zinc if feeding cooked home-diets.'
      });
    } else {
      notes.push({
        type: 'info',
        text: '<strong>Treats and Table Scraps:</strong> Ensure treats and table scraps stay below 10% of total calories. 10% of your pet\'s daily allowance is ' + Math.round(merCalories * 0.1) + ' kcal.'
      });
      notes.push({
        type: 'info',
        text: '<strong>Safe Food Storage:</strong> Keep kibble in its original bag to preserve the inner fat-barrier lining. Seal tightly and store in a cool, dry place. Use within 4-6 weeks of opening to prevent fat oxidation and nutrient loss.'
      });
      notes.push({
        type: 'success',
        text: '<strong>Diet Transition Protocol:</strong> When changing diets, follow a 7-10 day gradual transition schedule (25% new food, 50% new food, 75% new food) to prevent gastrointestinal microbiome shock and diarrhea.'
      });
    }

    // Render notes as elements
    notes.forEach(note => {
      const el = document.createElement('div');
      el.className = `checklist-item ${note.type}`;
      
      let svgMarkup = '';
      if (note.type === 'success') {
        svgMarkup = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
      } else if (note.type === 'warning') {
        svgMarkup = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`;
      } else {
        svgMarkup = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`;
      }

      el.innerHTML = `
        ${svgMarkup}
        <div>${note.text}</div>
      `;
      container.appendChild(el);
    });
  }

  // 9. LocalStorage Persistence
  saveToLocalStorage() {
    const data = {
      petName: this.petName,
      species: this.species,
      selectedBreeds: this.selectedBreeds,
      ageYears: this.ageYears,
      isSpayed: this.isSpayed,
      activityLevel: this.activityLevel,
      currentWeight: this.currentWeight,
      idealWeight: this.idealWeight,
      bcs: this.bcs,
      weightGoal: this.weightGoal,
      foodMode: this.foodMode,
      commType: this.commType,
      commKcal: this.commKcal,
      commKcalUnit: this.commKcalUnit,
      commCupWeight: this.commCupWeight,
      treatPct: this.treatPct,
      commProt: this.commProt,
      commFat: this.commFat,
      commFiber: this.commFiber,
      commMoist: this.commMoist,
      commCa: this.commCa,
      commP: this.commP,
      recipeIngredients: this.recipeIngredients,
      unitSystem: this.unitSystem,
      batchPeriod: this.batchPeriod,
      batchDays: this.batchDays
    };
    localStorage.setItem('petCalcData', JSON.stringify(data));
  }

  loadFromLocalStorage() {
    const saved = localStorage.getItem('petCalcData');
    if (!saved) return;
    
    try {
      const data = JSON.parse(saved);
      this.petName = data.petName || '';
      this.species = data.species || 'dog';
      this.selectedBreeds = data.selectedBreeds || [];
      this.ageYears = typeof data.ageYears === 'number' ? data.ageYears : 3;
      this.isSpayed = typeof data.isSpayed === 'boolean' ? data.isSpayed : true;
      this.activityLevel = data.activityLevel || 'normal';
      
      this.unitSystem = data.unitSystem || 'imperial';
      
      this.currentWeight = data.currentWeight || 22;
      this.idealWeight = data.idealWeight || 22;
      this.bcs = data.bcs || 5;
      this.weightGoal = data.weightGoal || 'maintain';
      
      this.foodMode = data.foodMode || 'commercial';
      this.commType = data.commType || 'dry';
      this.commKcal = data.commKcal || 3500;
      this.commKcalUnit = data.commKcalUnit || 'kg';
      this.commCupWeight = data.commCupWeight || 100;
      this.treatPct = typeof data.treatPct === 'number' ? data.treatPct : 10;
      this.commProt = data.commProt !== undefined ? data.commProt : null;
      this.commFat = data.commFat !== undefined ? data.commFat : null;
      this.commFiber = data.commFiber !== undefined ? data.commFiber : null;
      this.commMoist = data.commMoist !== undefined ? data.commMoist : null;
      this.commCa = data.commCa !== undefined ? data.commCa : null;
      this.commP = data.commP !== undefined ? data.commP : null;
      this.recipeIngredients = data.recipeIngredients || [];
      this.batchPeriod = data.batchPeriod || 'daily';
      this.batchDays = typeof data.batchDays === 'number' ? data.batchDays : 1;

      // Restore form element states
      this.dom.petName.value = this.petName;
      
      // Set active species class
      this.setSpecies(this.species);
      this.setSpayed(this.isSpayed);
      this.setActivity(this.activityLevel);
      
      // Age restore
      this.dom.ageYears.value = this.ageYears;

      // Global unit button states
      document.getElementById('btn-unit-metric').classList.toggle('active', this.unitSystem === 'metric');
      document.getElementById('btn-unit-imperial').classList.toggle('active', this.unitSystem === 'imperial');
      document.querySelectorAll('.unit-lbl').forEach(el => {
        el.innerText = this.unitSystem === 'metric' ? 'kg' : 'lbs';
      });

      // Weight restore
      this.dom.currentWeight.value = this.currentWeight;
      this.dom.idealWeight.value = this.idealWeight;
      
      // BCS slider restore
      this.dom.bcsSlider.value = this.bcs;
      this.updateBcsUI(this.bcs);
      
      // Weight goals restore
      this.setWeightGoal(this.weightGoal);

      // Food mode restore
      this.setFoodMode(this.foodMode);
      
      // Commercial mode restore
      this.dom.commFoodType.value = this.commType;
      this.dom.commFoodKcal.value = this.commKcal;
      this.dom.commFoodKcalUnit.value = this.commKcalUnit;
      if (this.commKcalUnit === 'cup') {
        this.dom.commCupWeightGroup.style.display = 'none';
      } else {
        this.dom.commCupWeightGroup.style.display = 'flex';
      }
      this.dom.commCupWeight.value = this.commCupWeight;
      this.dom.treatPercentage.value = this.treatPct;
      this.dom.treatPercentageVal.innerText = this.treatPct;
      this.dom.commProt.value = this.commProt !== null ? this.commProt : '';
      this.dom.commFat.value = this.commFat !== null ? this.commFat : '';
      this.dom.commFiber.value = this.commFiber !== null ? this.commFiber : '';
      this.dom.commMoist.value = this.commMoist !== null ? this.commMoist : '';
      this.dom.commCa.value = this.commCa !== null ? this.commCa : '';
      this.dom.commP.value = this.commP !== null ? this.commP : '';

      // Fresh food builder restore
      this.renderRecipeRows();
      this.updateRecipeTotals();
      
      // Restore batch period UI elements
      this.dom.batchPeriodSelect.value = this.batchPeriod;
      this.dom.batchDaysInput.value = this.batchDays;
      if (this.batchPeriod === 'custom') {
        this.dom.batchDaysInputContainer.style.display = 'flex';
      } else {
        this.dom.batchDaysInputContainer.style.display = 'none';
      }
      this.updateFoodNote();
      
      // Restore breed tags
      this.updateSelectedBreedTags();
      this.updateWeightSuggestion();

      // Theme is restored independently in init()

    } catch (e) {
      console.error('Error reading localStorage pet data', e);
    }
  }

  resetCalculator() {
    if (confirm('Are you sure you want to clear all calculator data and reset?')) {
      localStorage.removeItem('petCalcData');
      
      // Reset values in memory
      this.currentStep = 1;
      this.petName = '';
      this.selectedBreeds = [];
      this.ageYears = 3;
      this.isSpayed = true;
      this.activityLevel = 'normal';
      this.currentWeight = 22;
      this.idealWeight = 22;
      this.bcs = 5;
      this.weightGoal = 'maintain';
      this.foodMode = 'commercial';
      this.commKcal = 3500;
      this.commKcalUnit = 'kg';
      this.commCupWeight = 100;
      this.treatPct = 10;
      this.recipeIngredients = [];

      // Reset DOM elements
      this.dom.petName.value = '';
      this.dom.ageYears.value = 3;
      this.dom.currentWeight.value = 22;
      this.dom.idealWeight.value = 22;
      this.dom.bcsSlider.value = 5;
      this.dom.commFoodKcal.value = 3500;
      this.dom.commFoodKcalUnit.value = 'kg';
      this.dom.commCupWeight.value = 100;
      this.dom.treatPercentage.value = 10;
      this.dom.treatPercentageVal.innerText = 10;
      
      // Force trigger rebuilds
      this.setSpecies('dog');
      this.setSpayed(true);
      this.setActivity('normal');
      this.setWeightGoal('maintain');
      this.setFoodMode('commercial');
      this.updateBcsUI(5);
      this.renderBcsVisualizer();
      this.renderRecipeRows();
      this.updateRecipeTotals();
      this.updateSelectedBreedTags();
      this.updateWeightSuggestion();
      this.updateStepDisplay();
    }
  }
}

// Instantiate and bind to window for easy inline event hooks
const app = new PetFoodApp();
window.app = app;
window.addEventListener('DOMContentLoaded', () => {
  app.init();
});
