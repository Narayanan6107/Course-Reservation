const express = require('express');
const { enrollCourse, dropCourse, getMyEnrollments, getAllEnrollments, getCourseEnrollments, kickStudent } = require('../controllers/enrollmentController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.post('/:courseId/enroll', protect, enrollCourse);
router.post('/:courseId/drop', protect, dropCourse);
router.get('/my-enrollments', protect, getMyEnrollments);
router.get('/', protect, authorize('admin', 'instructor'), getAllEnrollments);
router.get('/course/:courseId', protect, authorize('admin', 'instructor'), getCourseEnrollments);
router.post('/kick/:enrollmentId', protect, authorize('admin', 'instructor'), kickStudent);

module.exports = router;
