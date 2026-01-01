// ============================================
// BACKEND API EMAIL SERVICE
// ============================================
// This service uses Node.js backend with Nodemailer
// For local: http://localhost:5001
// For production: Set REACT_APP_API_URL to your Render backend URL
// ============================================

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

// Volunteer Registration
export const sendVolunteerEmail = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/volunteer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Email sent successfully:', result);
      return { success: true, response: result };
    } else {
      console.error('Email sending failed:', result);
      return { success: false, error: result.error || 'Unknown error' };
    }
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message || 'Network error' };
  }
};

// Bulk Registration
export const sendBulkRegistrationEmail = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/bulk-registration`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Email sent successfully:', result);
      return { success: true, response: result };
    } else {
      console.error('Email sending failed:', result);
      return { success: false, error: result.error || 'Unknown error' };
    }
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message || 'Network error' };
  }
};

// Sponsorship Inquiry
export const sendSponsorshipEmail = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/sponsorship`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Email sent successfully:', result);
      return { success: true, response: result };
    } else {
      console.error('Email sending failed:', result);
      return { success: false, error: result.error || 'Unknown error' };
    }
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message || 'Network error' };
  }
};

// Pacer & Ambassador
export const sendPacerEmail = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/pacer`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Email sent successfully:', result);
      return { success: true, response: result };
    } else {
      console.error('Email sending failed:', result);
      return { success: false, error: result.error || 'Unknown error' };
    }
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message || 'Network error' };
  }
};

// Contact Us
export const sendContactEmail = async (formData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/contact`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();
    
    if (result.success) {
      console.log('Email sent successfully:', result);
      return { success: true, response: result };
    } else {
      console.error('Email sending failed:', result);
      return { success: false, error: result.error || 'Unknown error' };
    }
  } catch (error) {
    console.error('Email sending failed:', error);
    return { success: false, error: error.message || 'Network error' };
  }
};
