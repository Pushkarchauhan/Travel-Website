const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  image: {
    filename: {
      type: String,
      default: "listingimage",
    },
    url: {
      type: String,
      default:
        "https://media.istockphoto.com/id/171309023/photo/you-can-relax.jpg?s=1024x1024&w=is&k=20&c=0INbgwH66JrNzB4tboSaIusM9kwkJaPjFyOe8-Ac_ew=",
      set: (v) =>
        v === ""
          ? "https://media.istockphoto.com/id/171309023/photo/you-can-relax.jpg?s=1024x1024&w=is&k=20&c=0INbgwH66JrNzB4tboSaIusM9kwkJaPjFyOe8-Ac_ew="
          : v,
    },
  },
  price: {
    type: Number,
    required: true,
  },
  location: {
    type: String,
    required: true,
  },
  country: {
    type: String,
    required: true,
  },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Reviews",
    },
  ],
  owner: {
    type: Schema.Types.ObjectId,
    ref:"User"
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;
