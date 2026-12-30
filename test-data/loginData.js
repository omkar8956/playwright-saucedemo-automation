const loginTestData = [
  {
    testName: 'Valid user login',
    username: 'standard_user',
    password: 'secret_sauce',
    expectedResult: 'success'
  },
  {
    testName: 'Invalid password',
    username: 'standard_user',
    password: 'wrong_password',
    expectedResult: 'failure'
  },
  {
    testName: 'Locked user login',
    username: 'locked_out_user',
    password: 'secret_sauce',
    expectedResult: 'locked'
  }
];

module.exports = { loginTestData };