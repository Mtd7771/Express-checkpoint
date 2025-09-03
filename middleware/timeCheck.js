const timeCheck = (req, res, next) => {
  const now = new Date();
  const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const hour = now.getHours();

  // Check if it's Monday to Friday (1-5) and between 9 AM and 5 PM (9-16, since 17 is 5 PM)
  if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
    next(); // Proceed to the next middleware/route
  } else {
    res.send('<h1>Service available only during working hours (Monday to Friday, 9 AM to 5 PM)</h1>');
  }
};

module.exports = timeCheck;
