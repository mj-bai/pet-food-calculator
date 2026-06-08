// Mathematical Verification Script for Pet Nutrition Calculations

const breeds = {
  dog: {
    'Labrador Retriever': { minWt: 25, maxWt: 35, adjustment: 0.90 },
    'Golden Retriever': { minWt: 25, maxWt: 34, adjustment: 0.95 },
    'German Shepherd': { minWt: 29, maxWt: 45, adjustment: 1.00 },
    'French Bulldog': { minWt: 9, maxWt: 13, adjustment: 0.85 },
    'Beagle': { minWt: 9, maxWt: 14, adjustment: 0.90 },
    'Poodle (Standard)': { minWt: 20, maxWt: 32, adjustment: 1.00 },
    'Poodle (Miniature)': { minWt: 5, maxWt: 9, adjustment: 1.05 },
    'Chihuahua': { minWt: 1.5, maxWt: 3.0, adjustment: 1.10 },
    'Pug': { minWt: 6, maxWt: 9, adjustment: 0.80 },
    'Border Collie': { minWt: 14, maxWt: 22, adjustment: 1.20 },
    'Siberian Husky': { minWt: 16, maxWt: 27, adjustment: 1.10 },
    'Boxer': { minWt: 25, maxWt: 32, adjustment: 1.05 },
    'Great Dane': { minWt: 50, maxWt: 80, adjustment: 0.95 },
    'Dachshund': { minWt: 7, maxWt: 14, adjustment: 0.90 },
    'Shih Tzu': { minWt: 4, maxWt: 7.5, adjustment: 0.95 },
    'Yorkshire Terrier': { minWt: 1.5, maxWt: 3.2, adjustment: 1.05 },
    'Bulldog': { minWt: 18, maxWt: 23, adjustment: 0.80 },
    'Rottweiler': { minWt: 36, maxWt: 61, adjustment: 0.90 },
    'Boston Terrier': { minWt: 5, maxWt: 11, adjustment: 0.95 },
    'Pembroke Welsh Corgi': { minWt: 11, maxWt: 14, adjustment: 0.85 },
    'Australian Shepherd': { minWt: 18, maxWt: 29, adjustment: 1.05 },
    'Cavalier King Charles Spaniel': { minWt: 6, maxWt: 8, adjustment: 0.95 },
    'Cocker Spaniel': { minWt: 12, maxWt: 16, adjustment: 0.95 },
    'Doberman Pinscher': { minWt: 27, maxWt: 45, adjustment: 1.00 },
    'Miniature Schnauzer': { minWt: 5, maxWt: 9, adjustment: 0.95 },
    'Maltese': { minWt: 1.8, maxWt: 3.2, adjustment: 1.00 },
    'Bernese Mountain Dog': { minWt: 32, maxWt: 52, adjustment: 0.90 },
    'Great Pyrenees': { minWt: 39, maxWt: 52, adjustment: 0.85 },
    'Greyhound': { minWt: 27, maxWt: 36, adjustment: 1.10 },
    'Pit Bull Terrier': { minWt: 14, maxWt: 27, adjustment: 1.05 },
    'Pomeranian': { minWt: 1.4, maxWt: 3.2, adjustment: 1.05 },
    'German Shorthaired Pointer': { minWt: 20, maxWt: 32, adjustment: 1.10 },
    'Shetland Sheepdog': { minWt: 7, maxWt: 11, adjustment: 1.05 },
    'Mastiff': { minWt: 54, maxWt: 104, adjustment: 0.85 },
    'Brittany': { minWt: 14, maxWt: 18, adjustment: 1.10 },
    'Havanese': { minWt: 3, maxWt: 6, adjustment: 0.95 },
    'Cane Corso': { minWt: 41, maxWt: 50, adjustment: 0.95 },
    'English Springer Spaniel': { minWt: 18, maxWt: 23, adjustment: 1.05 },
    'Belgian Malinois': { minWt: 18, maxWt: 36, adjustment: 1.20 },
    'Basset Hound': { minWt: 18, maxWt: 29, adjustment: 0.80 },
    'Collie': { minWt: 23, maxWt: 34, adjustment: 1.00 },
    'Weimaraner': { minWt: 25, maxWt: 41, adjustment: 1.10 },
    'Vizsla': { minWt: 20, maxWt: 30, adjustment: 1.10 },
    'Shiba Inu': { minWt: 8, maxWt: 10, adjustment: 1.00 },
    'Bichon Frise': { minWt: 5, maxWt: 8, adjustment: 0.95 },
    'Rhodesian Ridgeback': { minWt: 32, maxWt: 39, adjustment: 1.05 },
    'Newfoundland': { minWt: 45, maxWt: 68, adjustment: 0.85 },
    'Akita': { minWt: 32, maxWt: 59, adjustment: 0.95 },
    'St. Bernard': { minWt: 54, maxWt: 82, adjustment: 0.85 },
    'Mixed Breed (Dog)': { minWt: 8, maxWt: 25, adjustment: 1.00 }
  },
  cat: {
    'Domestic Shorthair': { minWt: 3.5, maxWt: 5.5, adjustment: 1.00 },
    'Domestic Longhair': { minWt: 3.5, maxWt: 6.0, adjustment: 1.00 },
    'Maine Coon': { minWt: 4.5, maxWt: 10.0, adjustment: 1.00 },
    'Siamese': { minWt: 2.5, maxWt: 4.5, adjustment: 1.15 },
    'Bengal': { minWt: 4.0, maxWt: 7.0, adjustment: 1.10 },
    'Ragdoll': { minWt: 4.5, maxWt: 9.0, adjustment: 0.90 },
    'Persian': { minWt: 3.0, maxWt: 5.5, adjustment: 0.90 },
    'British Shorthair': { minWt: 4.0, maxWt: 7.5, adjustment: 0.85 },
    'Sphynx': { minWt: 3.0, maxWt: 5.0, adjustment: 1.25 },
    'Abyssinian': { minWt: 3.0, maxWt: 4.5, adjustment: 1.10 },
    'Birman': { minWt: 2.7, maxWt: 5.4, adjustment: 1.00 },
    'Russian Blue': { minWt: 3.6, maxWt: 6.8, adjustment: 1.00 },
    'Scottish Fold': { minWt: 2.7, maxWt: 5.9, adjustment: 0.90 },
    'American Shorthair': { minWt: 3.6, maxWt: 6.8, adjustment: 0.95 },
    'Devon Rex': { minWt: 2.3, maxWt: 4.5, adjustment: 1.15 },
    'Burmese': { minWt: 3.6, maxWt: 6.4, adjustment: 1.05 },
    'Oriental Shorthair': { minWt: 2.3, maxWt: 4.5, adjustment: 1.15 },
    'Mixed Breed (Cat)': { minWt: 3.5, maxWt: 5.5, adjustment: 1.00 }
  }
};

const ingredients = {
  'beef_85': { name: 'Ground Beef (85% lean)', kcal: 215, protein: 18.6, fat: 15.0, carbs: 0.0, water: 65.0 },
  'beef_95': { name: 'Ground Beef (95% lean)', kcal: 137, protein: 21.4, fat: 5.0, carbs: 0.0, water: 73.0 },
  'turkey_93': { name: 'Ground Turkey (93% lean)', kcal: 150, protein: 18.5, fat: 8.0, carbs: 0.0, water: 72.0 },
  'chicken_breast': { name: 'Chicken Breast (cooked)', kcal: 165, protein: 31.0, fat: 3.6, carbs: 0.0, water: 65.0 },
  'sweet_potato': { name: 'Sweet Potato (cooked)', kcal: 90, protein: 2.0, fat: 0.1, carbs: 21.0, water: 76.0 },
  'white_rice': { name: 'White Rice (cooked)', kcal: 130, protein: 2.7, fat: 0.3, carbs: 28.0, water: 68.0 },
  'pumpkin': { name: 'Pumpkin (pureed)', kcal: 34, protein: 1.0, fat: 0.1, carbs: 8.0, water: 90.0 },
  'salmon_oil': { name: 'Salmon Oil', kcal: 900, protein: 0.0, fat: 100.0, carbs: 0.0, water: 0.0 }
};

// Formula: RER = 70 * (weight_kg) ^ 0.75
function calculateRER(weightKg) {
  return 70 * Math.pow(weightKg, 0.75);
}

// Formula: MER = RER * lifeStageFactor * breedAdjustment * goalAdjustment
function calculateMER(rer, species, lifeStage, isSpayed, activityLevel, breedAdjustment, weightGoal) {
  let baseFactor = 1.0;
  
  if (species === 'dog') {
    if (lifeStage === 'puppy') {
      baseFactor = 2.0;
    } else if (lifeStage === 'senior') {
      baseFactor = 1.2;
    } else { // adult
      if (activityLevel === 'low') {
        baseFactor = 1.2;
      } else if (activityLevel === 'high') {
        baseFactor = 2.0;
      } else if (activityLevel === 'working') {
        baseFactor = 3.0;
      } else if (isSpayed) {
        baseFactor = 1.6;
      } else {
        baseFactor = 1.8;
      }
    }
  } else { // cat
    if (lifeStage === 'kitten') {
      baseFactor = 2.0;
    } else if (lifeStage === 'senior') {
      baseFactor = 1.1;
    } else { // adult
      if (activityLevel === 'low') {
        baseFactor = 1.0;
      } else if (activityLevel === 'high') {
        baseFactor = 1.6;
      } else if (isSpayed) {
        baseFactor = 1.2;
      } else {
        baseFactor = 1.4;
      }
    }
  }

  // Weight goal adjustment on the calorie target
  let goalFactor = 1.0;
  if (weightGoal === 'loss') {
    goalFactor = (species === 'dog') ? 0.8 : 0.75; // stricter reduction for weight loss
  } else if (weightGoal === 'gain') {
    goalFactor = 1.25;
  }

  return rer * baseFactor * breedAdjustment * goalFactor;
}

// Calculate mixed breed average weight and adjustment
function getMixedBreedInfo(species, selectedBreeds) {
  let totalMin = 0;
  let totalMax = 0;
  let totalAdj = 0;
  let countWithWeight = 0;
  let totalCount = selectedBreeds.length;

  if (totalCount === 0) return { minWt: 5, maxWt: 10, adjustment: 1.0 };

  selectedBreeds.forEach(breedName => {
    const breed = breeds[species][breedName];
    if (breed) {
      totalAdj += breed.adjustment;
      if (breed.minWt !== null) {
        totalMin += breed.minWt;
        totalMax += breed.maxWt;
        countWithWeight++;
      }
    }
  });

  const avgAdjustment = totalAdj / totalCount;
  const avgMin = countWithWeight > 0 ? totalMin / countWithWeight : (species === 'dog' ? 10 : 4);
  const avgMax = countWithWeight > 0 ? totalMax / countWithWeight : (species === 'dog' ? 20 : 6);

  return {
    minWt: Math.round(avgMin * 10) / 10,
    maxWt: Math.round(avgMax * 10) / 10,
    adjustment: Math.round(avgAdjustment * 100) / 100
  };
}

// Calculate recipe metrics
function calculateRecipe(recipeIngredients) {
  let totalWeight = 0;
  let totalKcal = 0;
  let totalProtein = 0;
  let totalFat = 0;
  let totalCarbs = 0;

  recipeIngredients.forEach(item => {
    const ing = ingredients[item.id];
    if (ing) {
      const weight = item.weightGrams;
      totalWeight += weight;
      
      const factor = weight / 100;
      totalKcal += ing.kcal * factor;
      totalProtein += ing.protein * factor;
      totalFat += ing.fat * factor;
      totalCarbs += ing.carbs * factor;
    }
  });

  const kcalPerGram = totalWeight > 0 ? totalKcal / totalWeight : 0;
  const proteinPercent = totalWeight > 0 ? (totalProtein / totalWeight) * 100 : 0;
  const fatPercent = totalWeight > 0 ? (totalFat / totalWeight) * 100 : 0;
  const carbsPercent = totalWeight > 0 ? (totalCarbs / totalWeight) * 100 : 0;

  // Calorie breakdown (Modified Atwater or direct percentage of calories)
  // Direct energy contribution from nutrients:
  // Protein = 3.5 kcal/g, Fat = 8.5 kcal/g, Carbs = 3.5 kcal/g
  const proteinKcal = totalProtein * 3.5;
  const fatKcal = totalFat * 8.5;
  const carbsKcal = totalCarbs * 3.5;
  const sumKcal = proteinKcal + fatKcal + carbsKcal;

  const proteinEnergyPct = sumKcal > 0 ? (proteinKcal / sumKcal) * 100 : 0;
  const fatEnergyPct = sumKcal > 0 ? (fatKcal / sumKcal) * 100 : 0;
  const carbsEnergyPct = sumKcal > 0 ? (carbsKcal / sumKcal) * 100 : 0;

  return {
    totalWeightGrams: totalWeight,
    totalKcal: Math.round(totalKcal),
    kcalPer100g: Math.round(kcalPerGram * 100),
    proteinPct: Math.round(proteinPercent * 10) / 10,
    fatPct: Math.round(fatPercent * 10) / 10,
    carbsPct: Math.round(carbsPercent * 10) / 10,
    proteinEnergyPct: Math.round(proteinEnergyPct),
    fatEnergyPct: Math.round(fatEnergyPct),
    carbsEnergyPct: Math.round(carbsEnergyPct)
  };
}

// Running Tests
console.log('=== Running Pet Nutrition Math Tests ===');

// Test 1: RER formula
const rer10kg = calculateRER(10);
const expectedRer10kg = 70 * Math.pow(10, 0.75); // ~393.6 kcal
console.log(`Test 1 (RER 10kg): calculated = ${rer10kg.toFixed(2)}, expected = ${expectedRer10kg.toFixed(2)}`);
if (Math.abs(rer10kg - expectedRer10kg) < 0.01) {
  console.log('✅ RER Calculation Passed');
} else {
  console.log('❌ RER Calculation Failed');
}

// Test 2: Breed mixing weights and adjustments
// Mix: Labrador (25-35kg, adj 0.9) and Border Collie (14-22kg, adj 1.2)
const mixInfo = getMixedBreedInfo('dog', ['Labrador Retriever', 'Border Collie']);
const expectedMin = (25 + 14) / 2; // 19.5
const expectedMax = (35 + 22) / 2; // 28.5
const expectedAdj = (0.9 + 1.2) / 2; // 1.05
console.log(`Test 2 (Mixed Breed): minWt = ${mixInfo.minWt} (expected ${expectedMin}), maxWt = ${mixInfo.maxWt} (expected ${expectedMax}), adj = ${mixInfo.adjustment} (expected ${expectedAdj})`);
if (mixInfo.minWt === expectedMin && mixInfo.maxWt === expectedMax && mixInfo.adjustment === expectedAdj) {
  console.log('✅ Mixed Breed Info Aggregator Passed');
} else {
  console.log('❌ Mixed Breed Info Aggregator Failed');
}

// Test 3: MER calculation
// Dog, 10kg (RER ~393.6), adult, neutered (factor 1.6), breed adj 1.03, weight goal maintenance (factor 1.0)
const mer = calculateMER(rer10kg, 'dog', 'adult', true, 'moderate', 1.03, 'maintain');
const expectedMer = rer10kg * 1.6 * 1.03 * 1.0; // ~648.7 kcal
console.log(`Test 3 (MER): calculated = ${mer.toFixed(2)}, expected = ${expectedMer.toFixed(2)}`);
if (Math.abs(mer - expectedMer) < 0.01) {
  console.log('✅ MER Calculation Passed');
} else {
  console.log('❌ MER Calculation Failed');
}

// Test 4: Recipe builder calculations
// Recipe: 200g Ground Beef (85% lean) + 100g Sweet Potato + 10g Salmon Oil
// Ground Beef: 215 kcal/100g, 18.6g protein, 15.0g fat, 0.0g carbs
// Sweet Potato: 90 kcal/100g, 2.0g protein, 0.1g fat, 21.0g carbs
// Salmon Oil: 900 kcal/100g, 0.0g protein, 100.0g fat, 0.0g carbs
// Total Weight = 310g
// Total kcal = (215 * 2) + 90 + (900 * 0.1) = 430 + 90 + 90 = 610 kcal
// Total protein = (18.6 * 2) + 2.0 = 39.2g
// Total fat = (15.0 * 2) + 0.1 + (100 * 0.1) = 30 + 0.1 + 10 = 40.1g
// Total carbs = 21g
const recipe = [
  { id: 'beef_85', weightGrams: 200 },
  { id: 'sweet_potato', weightGrams: 100 },
  { id: 'salmon_oil', weightGrams: 10 }
];
const recipeResult = calculateRecipe(recipe);
console.log(`Test 4 (Recipe Weight): calculated = ${recipeResult.totalWeightGrams}g, expected = 310g`);
console.log(`Test 4 (Recipe Calories): calculated = ${recipeResult.totalKcal} kcal, expected = 610 kcal`);
console.log(`Test 4 (Recipe kcal/100g): calculated = ${recipeResult.kcalPer100g} kcal/100g, expected = 197 kcal/100g`);

if (recipeResult.totalWeightGrams === 310 && recipeResult.totalKcal === 610 && recipeResult.kcalPer100g === 197) {
  console.log('✅ Recipe Calculation Passed');
} else {
  console.log('❌ Recipe Calculation Failed');
}
