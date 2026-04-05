const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

exports.enrollCourse = async (req, res, next) => {
  try {
    const courseId = req.params.courseId;
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });

    const existingEnrollment = await Enrollment.findOne({ user: req.user.id, course: courseId });
    if (existingEnrollment) {
      if (existingEnrollment.status === 'dropped') {
        // Re-enroll
        existingEnrollment.status = course.enrolledCount < course.capacity ? 'enrolled' : 'waitlisted';
        await existingEnrollment.save();
        if (existingEnrollment.status === 'enrolled') {
          course.enrolledCount += 1;
          await course.save();
        }
        return res.json(existingEnrollment);
      }
      return res.status(400).json({ message: 'Already enrolled or waitlisted' });
    }

    const status = course.enrolledCount < course.capacity ? 'enrolled' : 'waitlisted';
    const enrollment = await Enrollment.create({ user: req.user.id, course: courseId, status });

    if (status === 'enrolled') {
      course.enrolledCount += 1;
      await course.save();
    }

    res.status(201).json(enrollment);
  } catch (err) {
    next(err);
  }
};

exports.dropCourse = async (req, res, next) => {
  try {
    const courseId = req.params.courseId;
    const enrollment = await Enrollment.findOne({ user: req.user.id, course: courseId });
    
    if (!enrollment || enrollment.status === 'dropped') {
      return res.status(400).json({ message: 'Not enrolled in this course' });
    }

    const previousStatus = enrollment.status;
    enrollment.status = 'dropped';
    await enrollment.save();

    if (previousStatus === 'enrolled') {
      const course = await Course.findById(courseId);
      course.enrolledCount -= 1;
      
      // Auto-promote waitlisted student
      const nextInLine = await Enrollment.findOne({ course: courseId, status: 'waitlisted' }).sort('enrolledAt');
      if (nextInLine) {
        nextInLine.status = 'enrolled';
        await nextInLine.save();
        course.enrolledCount += 1; // takes the spot
      }
      await course.save();
    }

    res.json({ message: 'Course dropped successfully' });
  } catch (err) {
    next(err);
  }
};

exports.getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find({ user: req.user.id })
      .populate({
        path: 'course',
        populate: { path: 'instructor', select: 'name' }
      });
    res.json(enrollments);
  } catch (err) {
    next(err);
  }
};

exports.getAllEnrollments = async (req, res, next) => {
  try {
    const enrollments = await Enrollment.find()
      .populate('user', 'name email')
      .populate('course', 'title');
    res.json(enrollments);
  } catch (err) {
    next(err);
  }
};

exports.getCourseEnrollments = async (req, res, next) => {
  try {
    const courseId = req.params.courseId;
    const course = await Course.findById(courseId);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const enrollments = await Enrollment.find({ course: courseId }).populate('user', 'name email');
    res.json(enrollments);
  } catch (err) {
    next(err);
  }
};

exports.kickStudent = async (req, res, next) => {
  try {
    const enrollment = await Enrollment.findById(req.params.enrollmentId).populate('course');
    if (!enrollment || enrollment.status === 'dropped') {
       return res.status(400).json({ message: 'Invalid or already dropped enrollment' });
    }

    const course = enrollment.course;
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const previousStatus = enrollment.status;
    enrollment.status = 'dropped';
    await enrollment.save();

    if (previousStatus === 'enrolled') {
      course.enrolledCount -= 1;
      
      const nextInLine = await Enrollment.findOne({ course: course._id, status: 'waitlisted' }).sort('enrolledAt');
      if (nextInLine) {
        nextInLine.status = 'enrolled';
        await nextInLine.save();
        course.enrolledCount += 1;
      }
      await course.save();
    }

    res.json({ message: 'Student kicked effectively' });
  } catch (err) {
    next(err);
  }
};

