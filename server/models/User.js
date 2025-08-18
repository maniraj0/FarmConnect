class User {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.email = data.email;
    this.phone = data.phone;
    this.location = data.location;
    this.farmSize = data.farm_size;
    this.primaryCrop = data.primary_crop;
    this.experience = data.experience;
    this.createdAt = data.created_at;
  }

  static validate(userData) {
    const errors = [];
    
    if (!userData.name || userData.name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long');
    }
    
    if (!userData.email || !this.isValidEmail(userData.email)) {
      errors.push('Valid email is required');
    }
    
    if (userData.phone && !this.isValidPhone(userData.phone)) {
      errors.push('Invalid phone number format');
    }
    
    return errors;
  }

  static isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  static isValidPhone(phone) {
    const phoneRegex = /^[+]?[\d\s-()]{10,15}$/;
    return phoneRegex.test(phone);
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      location: this.location,
      farmSize: this.farmSize,
      primaryCrop: this.primaryCrop,
      experience: this.experience,
      createdAt: this.createdAt
    };
  }
}

module.exports = User;