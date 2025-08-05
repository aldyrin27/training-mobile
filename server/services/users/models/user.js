const { getDb } = require("../config/mongo");
const { ObjectId } = require("mongodb");

class User {
  static getCollection() {
    return getDb().collection("users");
  }

  static findAll() {
    return User.getCollection()
      .find({}, { projection: { password: 0 } })
      .toArray();
  }

  static findById(id) {
    return User.getCollection().findOne(
      {
        _id: new ObjectId(id),
      },
      { projection: { password: 0 } }
    );
  }

  static createUser(data) {
    return User.getCollection().insertOne(data);
  }

  static deleteUser(id) {
    return User.getCollection().deleteOne({
      _id: new ObjectId(id),
    });
  }
}

module.exports = User;
