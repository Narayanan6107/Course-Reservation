export const detectConflict = (existingEnrollments, newCourse) => {
  // simple mock conflict detector based on day and start time
  // in a real system we'd parse integers and check ranges
  for (let env of existingEnrollments) {
    for (let currentSched of env.course.schedule) {
      for (let newSched of newCourse.schedule) {
        if (currentSched.day === newSched.day) {
          if (currentSched.startTime === newSched.startTime) {
            return true;
          }
        }
      }
    }
  }
  return false;
};
