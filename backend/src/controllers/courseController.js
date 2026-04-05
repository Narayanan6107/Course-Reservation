const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');

exports.getCourses = async (req, res, next) => {
  try {
    const query = req.query.instructor ? { instructor: req.query.instructor } : {};
    const courses = await Course.find(query)
      .populate('instructor', 'name')
      .populate('prerequisites', 'title');
    res.json(courses);
  } catch (err) {
    next(err);
  }
};

exports.getCourseById = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
      .populate('instructor', 'name')
      .populate('prerequisites', 'title');
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    next(err);
  }
};

exports.createCourse = async (req, res, next) => {
  try {
    const course = await Course.create({
      ...req.body,
      instructor: req.user.id // or req.body.instructor if admin
    });
    res.status(201).json(course);
  } catch (err) {
    next(err);
  }
};

exports.updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!course) return res.status(404).json({ message: 'Course not found' });
    res.json(course);
  } catch (err) {
    next(err);
  }
};

exports.deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    // also delete related enrollments
    await Enrollment.deleteMany({ course: req.params.id });
    res.json({ message: 'Course deleted' });
  } catch (err) {
    next(err);
  }
};

exports.addAnnouncement = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    
    // Verify instructor ownership
    if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to add announcements to this course' });
    }

    course.announcements.push({ text: req.body.text });
    await course.save();
    
    res.status(201).json(course.announcements);
  } catch (err) {
    next(err);
  }
};

