const mongoose = require('mongoose');

const RechercheSchema = mongoose.Schema(
  {
    query: {
      type: String,
      required: true,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'utilisateur',
      required: false,
    },
  },
  { timestamps: { createdAt: true, updatedAt: true } }
);

module.exports = mongoose.model('Recherche', RechercheSchema);
