const logger = (req, res, next) => {
  const sensitiveFields = ['password', 'token', 'creditcard', 'cardnumber', 'cvv', 'authorization', 'secret', 'ccnum', 'card_num', 'pass_word'];
  
  const maskData = (data) => {
    if (!data || typeof data !== 'object') return data;
    
    if (Array.isArray(data)) {
      return data.map(item => maskData(item));
    }
    
    const masked = {};
    for (const key in data) {
      if (typeof data[key] === 'object' && data[key] !== null) {
        masked[key] = maskData(data[key]);
      } else if (sensitiveFields.some(field => key.toLowerCase().includes(field))) {
        masked[key] = '***';
      } else {
        masked[key] = data[key];
      }
    }
    return masked;
  };

  const maskedQuery = maskData(req.query);
  const maskedBody = maskData(req.body);
  
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  if (Object.keys(maskedQuery).length > 0) {
    console.log('Query:', JSON.stringify(maskedQuery));
  }
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('Body:', JSON.stringify(maskedBody));
  }
  
  next();
};

module.exports = logger;
