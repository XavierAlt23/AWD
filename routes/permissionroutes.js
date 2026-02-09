const express = require('express');
const router = express.Router();
const Permission = require('../module/permissionmodel');
// ===== Permission (GET ALL) =====
router.get('/permission', async (req, res) => {
  try {
    const permissions = await Permission.find();
    res.json(permissions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/permission', async (req, res) => {
  // Si por alguna razón no llega body:
  if (!req.body) {
    return res.status(400).json({ message: 'Request body vacío' });
  }

  const permissionObject = new Permission({
    _id: req.body._id ?? null,
    PermissionID: req.body.PermissionID ?? null,
    PermissionName: req.body.PermissionName ?? null,
    Module: req.body.Module ?? null,
    Action: req.body.Action ?? null,
    Description: req.body.Description ?? null,
    Link: req.body.Link ?? null,
    Icon: req.body.Icon ?? null
  });

  try {
    const newPermission = await permissionObject.save();
    res.status(201).json(newPermission);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});




module.exports = router;