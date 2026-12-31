
const { users } = require('./userCredentials');

const loginTestData = [
  {
    testName: 'Valid user login',
    username: users.standardUser.username,
    password: users.standardUser.password,
    expectedResult: 'success'
  },
  {
    testName: 'Invalid password',
    username: users.standardUser.username,
    password: 'wrong_password',
    expectedResult: 'failure'
  },
  {
    testName: 'Locked user login',
    username: users.lockedUser.username,
    password: users.lockedUser.password,
    expectedResult: 'locked'
  }
];

module.exports = { loginTestData };
