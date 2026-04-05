export const getRecommendations = (allCourses, userTags) => {
  if (!userTags || userTags.length === 0) return Array.from(allCourses).slice(0, 3);
  
  const scored = allCourses.map(course => {
    let score = 0;
    course.tags.forEach(tag => {
      if (userTags.includes(tag)) score++;
    });
    return { ...course, score };
  });

  return scored.sort((a, b) => b.score - a.score).slice(0, 3);
};
