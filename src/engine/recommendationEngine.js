import insurancePlans, { CATEGORIES } from '../data/insurancePlans';

/**
 * WEFinance-AI Recommendation Engine
 * 
 * Weighted scoring algorithm that matches user profiles to insurance plans.
 * Returns ranked recommendations with personalized explanations.
 */

const WEIGHTS = {
  budgetMatch: 0.25,
  coverageAdequacy: 0.20,
  ageSuitability: 0.15,
  healthFit: 0.15,
  familyNeeds: 0.15,
  planQuality: 0.10,
};

// Map user-selected insurance types to categories
const TYPE_MAP = {
  health: CATEGORIES.HEALTH,
  'term life': CATEGORIES.TERM_LIFE,
  'term-life': CATEGORIES.TERM_LIFE,
  accident: CATEGORIES.ACCIDENT,
  'critical illness': CATEGORIES.CRITICAL_ILLNESS,
  'critical-illness': CATEGORIES.CRITICAL_ILLNESS,
  'family floater': CATEGORIES.FAMILY_FLOATER,
  'family-floater': CATEGORIES.FAMILY_FLOATER,
};

function scoreBudgetMatch(plan, userBudget) {
  if (!userBudget || userBudget <= 0) return 0.5;
  const annual = plan.annualPremium;
  const monthlyBudget = userBudget;
  const annualBudget = monthlyBudget * 12;

  if (annual <= annualBudget * 0.5) return 1.0; // Well within budget
  if (annual <= annualBudget * 0.75) return 0.9;
  if (annual <= annualBudget) return 0.8;
  if (annual <= annualBudget * 1.1) return 0.6; // Slightly over
  if (annual <= annualBudget * 1.3) return 0.4;
  if (annual <= annualBudget * 1.5) return 0.2;
  return 0.05; // Way over budget
}

function scoreCoverageAdequacy(plan, annualIncome) {
  if (!annualIncome || annualIncome <= 0) return 0.5;
  const ratio = plan.coverageAmount / annualIncome;

  // Ideal coverage is 5–10x annual income for term, 3–5x for health
  if (plan.category === CATEGORIES.TERM_LIFE) {
    if (ratio >= 8 && ratio <= 15) return 1.0;
    if (ratio >= 5) return 0.8;
    if (ratio >= 3) return 0.6;
    return 0.3;
  }

  // For health plans, coverage of 3–10 lakhs is typical
  if (ratio >= 0.5 && ratio <= 3) return 1.0;
  if (ratio >= 0.3) return 0.8;
  if (ratio >= 0.1) return 0.6;
  return 0.4;
}

function scoreAgeSuitability(plan, userAge) {
  if (!userAge) return 0.5;
  const { min, max } = plan.ageRange;

  if (userAge < min || userAge > max) return 0;

  // Sweet spots by age group
  if (userAge >= 18 && userAge <= 35) {
    // Young adults benefit from term life and accident
    if (plan.category === CATEGORIES.TERM_LIFE) return 1.0;
    if (plan.category === CATEGORIES.ACCIDENT) return 0.9;
    if (plan.category === CATEGORIES.HEALTH) return 0.85;
    return 0.7;
  }

  if (userAge >= 36 && userAge <= 50) {
    // Mid-career: all types are important
    if (plan.category === CATEGORIES.FAMILY_FLOATER) return 1.0;
    if (plan.category === CATEGORIES.TERM_LIFE) return 0.95;
    if (plan.category === CATEGORIES.CRITICAL_ILLNESS) return 0.9;
    if (plan.category === CATEGORIES.HEALTH) return 0.85;
    return 0.8;
  }

  if (userAge > 50) {
    // Older adults: health and critical illness prioritized
    if (plan.category === CATEGORIES.HEALTH) return 1.0;
    if (plan.category === CATEGORIES.CRITICAL_ILLNESS) return 0.95;
    if (plan.category === CATEGORIES.FAMILY_FLOATER) return 0.85;
    return 0.6;
  }

  return 0.7;
}

function scoreHealthFit(plan, healthStatus, preExisting, smoker) {
  let score = 0.7;

  if (healthStatus === 'excellent') score += 0.2;
  else if (healthStatus === 'good') score += 0.1;
  else if (healthStatus === 'fair') score -= 0.05;
  else if (healthStatus === 'poor') score -= 0.15;

  if (preExisting && preExisting.length > 0) {
    const hasConditions = preExisting.filter(c => c && c.toLowerCase() !== 'none').length > 0;
    if (hasConditions) {
      if (plan.preExistingCover) {
        score += 0.15;
        if (plan.preExistingWaitYears <= 3) score += 0.05;
      } else {
        score -= 0.1;
      }
    }
  }

  if (smoker && plan.category === CATEGORIES.TERM_LIFE) {
    score -= 0.1; // Smokers pay higher premiums
  }

  return Math.max(0, Math.min(1, score));
}

function scoreFamilyNeeds(plan, familySize) {
  if (!familySize || familySize <= 1) {
    // Single person
    if (plan.category === CATEGORIES.FAMILY_FLOATER) return 0.3;
    if (plan.category === CATEGORIES.HEALTH) return 1.0;
    return 0.7;
  }

  if (familySize === 2) {
    if (plan.category === CATEGORIES.FAMILY_FLOATER) return 0.9;
    if (plan.category === CATEGORIES.TERM_LIFE) return 1.0;
    return 0.7;
  }

  if (familySize >= 3) {
    if (plan.category === CATEGORIES.FAMILY_FLOATER) return 1.0;
    if (plan.category === CATEGORIES.TERM_LIFE) return 0.95;
    if (plan.maternityCover) return 0.85;
    return 0.6;
  }

  return 0.5;
}

function scorePlanQuality(plan) {
  let score = 0;
  score += (plan.rating / 5) * 0.4;
  score += (plan.claimSettlement / 100) * 0.4;
  score += Math.min(plan.features.length / 10, 1) * 0.2;
  return Math.min(1, score);
}

function generateExplanation(plan, scores, userProfile) {
  const reasons = [];

  if (scores.budgetMatch >= 0.8) {
    reasons.push(`Fits well within your monthly budget of ₹${userProfile.budget?.toLocaleString('en-IN')}`);
  } else if (scores.budgetMatch >= 0.5) {
    reasons.push(`Moderate fit for your budget — premium is ₹${plan.monthlyPremium?.toLocaleString('en-IN')}/month`);
  }

  if (scores.coverageAdequacy >= 0.8) {
    reasons.push(`Coverage of ₹${(plan.coverageAmount / 100000).toFixed(0)} Lakh is well-suited to your income level`);
  }

  if (plan.claimSettlement >= 95) {
    reasons.push(`Excellent claim settlement ratio of ${plan.claimSettlement}%`);
  } else if (plan.claimSettlement >= 85) {
    reasons.push(`Good claim settlement ratio of ${plan.claimSettlement}%`);
  }

  if (plan.rating >= 4.5) {
    reasons.push(`Top-rated plan with ${plan.rating}/5 customer rating`);
  }

  if (userProfile.familySize >= 3 && plan.category === CATEGORIES.FAMILY_FLOATER) {
    reasons.push(`Family floater covers your entire family of ${userProfile.familySize} under one policy`);
  }

  if (userProfile.familySize >= 2 && plan.maternityCover) {
    reasons.push('Includes maternity and newborn baby coverage');
  }

  if (plan.preExistingCover && userProfile.preExisting?.some(c => c && c.toLowerCase() !== 'none')) {
    reasons.push(`Covers pre-existing conditions after ${plan.preExistingWaitYears}-year waiting period`);
  }

  plan.highlights.forEach(h => {
    if (!reasons.some(r => r.includes(h))) {
      reasons.push(h);
    }
  });

  return reasons.slice(0, 5);
}

function generateWarnings(plan, userProfile) {
  const warnings = [];

  if (userProfile.age && (userProfile.age < plan.ageRange.min || userProfile.age > plan.ageRange.max)) {
    warnings.push(`You are outside the eligible age range (${plan.ageRange.min}–${plan.ageRange.max} years)`);
  }

  if (plan.preExistingWaitYears > 0 && userProfile.preExisting?.some(c => c && c.toLowerCase() !== 'none')) {
    warnings.push(`Pre-existing conditions have a ${plan.preExistingWaitYears}-year waiting period before coverage`);
  }

  if (plan.annualPremium > (userProfile.budget || 0) * 12) {
    warnings.push(`Annual premium of ₹${plan.annualPremium.toLocaleString('en-IN')} exceeds your yearly budget`);
  }

  plan.exclusions.slice(0, 2).forEach(ex => warnings.push(ex));

  return warnings;
}

export function getRecommendations(userProfile) {
  const {
    age,
    healthStatus,
    annualIncome,
    budget,
    familySize,
    insuranceTypes,
    preExisting,
    smoker,
  } = userProfile;

  // Filter by selected insurance types
  let filteredPlans = insurancePlans;
  if (insuranceTypes && insuranceTypes.length > 0) {
    const selectedCategories = insuranceTypes.map(t => TYPE_MAP[t.toLowerCase()] || t);
    filteredPlans = insurancePlans.filter(p => selectedCategories.includes(p.category));
  }

  // Filter by age eligibility
  if (age) {
    filteredPlans = filteredPlans.filter(p => age >= p.ageRange.min && age <= p.ageRange.max);
  }

  // Score each plan
  const scoredPlans = filteredPlans.map(plan => {
    const scores = {
      budgetMatch: scoreBudgetMatch(plan, budget),
      coverageAdequacy: scoreCoverageAdequacy(plan, annualIncome),
      ageSuitability: scoreAgeSuitability(plan, age),
      healthFit: scoreHealthFit(plan, healthStatus, preExisting, smoker),
      familyNeeds: scoreFamilyNeeds(plan, familySize),
      planQuality: scorePlanQuality(plan),
    };

    const totalScore = Object.entries(WEIGHTS).reduce(
      (sum, [key, weight]) => sum + (scores[key] || 0) * weight,
      0
    );

    const matchPercentage = Math.round(totalScore * 100);

    return {
      plan,
      scores,
      matchPercentage: Math.min(99, Math.max(15, matchPercentage)),
      reasons: generateExplanation(plan, scores, userProfile),
      warnings: generateWarnings(plan, userProfile),
      estimatedMonthlyPremium: plan.monthlyPremium,
      estimatedAnnualPremium: plan.annualPremium,
    };
  });

  // Sort by match percentage descending
  scoredPlans.sort((a, b) => b.matchPercentage - a.matchPercentage);

  return scoredPlans;
}

export function getTopRecommendation(userProfile) {
  const results = getRecommendations(userProfile);
  return results.length > 0 ? results[0] : null;
}

export function compareRecommendations(ids, userProfile) {
  const results = getRecommendations(userProfile);
  return results.filter(r => ids.includes(r.plan.id));
}
