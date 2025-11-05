
// Mock usage data for demonstration
export const getMockUserUsage = () => ({
  totalCredits: 400,
  usedCredits: 110,
  remainingCredits: 290,
});

export const getCreditUsage = (usage: { usedCredits: number, remainingCredits: number | string }) => {
  return {
    creditsUsed: usage.usedCredits,
    creditsRemaining: usage.remainingCredits,
  };
};

export const getRemainingUsage = (usage: { remainingCredits: number | string }) => {
  return usage.remainingCredits;
};

    