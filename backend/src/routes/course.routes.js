const express = require('express');
const { getCourses, getCourseById, createCourse, updateCourse, deleteCourse } = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.route('/')
  .get(getCourses)
  .post(protect, authorize('admin', 'instructor'), createCourse);

router.route('/:id')
  .get(getCourseById)
  .put(protect, authorize('admin', 'instructor'), updateCourse)
  .delete(protect, authorize('admin', 'instructor'), deleteCourse);

router.post('/:id/announcements', protect, authorize('admin', 'instructor'), require('../controllers/courseController').addAnnouncement);

module.exports = router;
