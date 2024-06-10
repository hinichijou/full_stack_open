const mongoose = require('mongoose')

const uniqueValidator = require('mongoose-unique-validator')

//const opts = { toObject: { virtuals: true } }

const schema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      minlength: 4,
    },
    born: {
      type: Number,
    },
    //An option for 8.26, store books for author
    // books: [
    //   {
    //     type: mongoose.Schema.Types.ObjectId,
    //     ref: 'Book',
    //   },
    // ],
  }
  //opts
)

//8.26: The Principle of Least Cardinality states that one-to-many relationships, like author to blog post, should be stored on the "many" side.
//In other words, blog posts should store their author, authors should not store all their posts.  That's where virtual populate comes in.
schema.virtual('bookCount', {
  ref: 'Book', // The model to use
  localField: '_id', // Find people where `localField`
  foreignField: 'author', // is equal to `foreignField`
  count: true, // And only get the number of docs
})

schema.plugin(uniqueValidator)

module.exports = mongoose.model('Author', schema)
