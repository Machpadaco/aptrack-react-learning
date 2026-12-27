const express = require('express')
const {
  getActions,
  createAction,
  updateAction,
  deleteAction,
} = require('../controllers/actionController')
const { protect } = require('../middleware/authMiddleware')

const router = express.Router({ mergeParams: true })

router.use(protect)

router.route('/').get(getActions).post(createAction)
router.route('/:actionId').put(updateAction).delete(deleteAction)

module.exports = router