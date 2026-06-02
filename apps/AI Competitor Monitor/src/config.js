export const COMPETITORS = [
  { name: "Comcraft", url: "https://www.facebook.com/comcraft.ds" },
  { name: "Techhub", url: "https://www.facebook.com/techhub.arip" },
  { name: "CPUCore2Duo", url: "https://www.facebook.com/CPUCore2Duo" },
  { name: "Extreme IT", url: "https://www.facebook.com/ExtremeITReview" }
];

export const calculateScore = (likes, comments, shares) => {
  return (likes * 1) + (comments * 3) + (shares * 5);
};
