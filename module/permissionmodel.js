const mongoose = require('mongoose');

const permissionSchema = mongoose.Schema(
  {
    _id: { type: String },
    PermissionID: { type: Number },
    PermissionName: { type: String, required: true },
    Module: { type: String, required: true },
    Action: { type: String, required: true },
    Description: { type: String },
    Link: { type: String, default: null },
    Icon: { type: String }
  },
  { collection: 'permission' }
);

module.exports = mongoose.model('permission', permissionSchema);
