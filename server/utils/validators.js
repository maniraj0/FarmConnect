class Validators {
  static validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static validatePhone(phone) {
    const phoneRegex = /^[+]?[\d\s-()]{10,15}$/;
    return phoneRegex.test(phone);
  }

  static validateCropData(data) {
    const errors = [];
    
    if (!data.soilType) errors.push('Soil type is required');
    if (!data.rainfall || data.rainfall < 0) errors.push('Valid rainfall amount is required');
    if (!data.temperature) errors.push('Temperature is required');
    
    return errors;
  }

  static validateUserRegistration(userData) {
    const errors = [];
    
    if (!userData.name || userData.name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long');
    }
    
    if (!userData.email || !this.validateEmail(userData.email)) {
      errors.push('Valid email is required');
    }
    
    if (userData.phone && !this.validatePhone(userData.phone)) {
      errors.push('Invalid phone number format');
    }
    
    return errors;
  }
}

module.exports = Validators;