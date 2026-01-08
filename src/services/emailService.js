// ============================================
// BACKEND API EMAIL SERVICE
// ============================================
// This service uses Node.js backend with Nodemailer
// Robust system with multiple fallback endpoints
// ============================================

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';
const FALLBACK_API_URL = 'https://marathon-backend-icyc.onrender.com';

// Helper function to try multiple API endpoints with fallback
const tryMultipleEndpoints = async (endpoint, formData) => {
  const urls = [
    `${API_BASE_URL}${endpoint}`,
    `${FALLBACK_API_URL}${endpoint}`
  ];
  
  let lastError = null;
  
  for (const url of urls) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 25000); // 25 second timeout
      
      console.log(`Trying ${url}...`);
      
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
        signal: controller.signal
      });
      
      clearTimeout(timeoutId);
      
      if (response.ok) {
        const result = await response.json();
        console.log(`✅ Success with ${url}`);
        return { success: true, response: result, url };
      }
    } catch (error) {
      console.warn(`❌ Failed with ${url}:`, error.message);
      lastError = error;
      continue; // Try next endpoint
    }
  }
  
  // All endpoints failed
  console.error('All endpoints failed:', lastError);
  return { 
    success: false, 
    error: lastError?.name === 'AbortError' 
      ? 'Request timeout. Please try again or contact us directly at shubham@fitcover360.com'
      : 'All servers are currently unavailable. Please contact us directly at shubham@fitcover360.com or +91 9284088936'
  };
};

// Volunteer Registration
export const sendVolunteerEmail = async (formData) => {
  return await tryMultipleEndpoints('/api/volunteer', formData);
};

// Bulk Registration
export const sendBulkRegistrationEmail = async (formData) => {
  return await tryMultipleEndpoints('/api/bulk-registration', formData);
};

// Sponsorship Inquiry
export const sendSponsorshipEmail = async (formData) => {
  return await tryMultipleEndpoints('/api/sponsorship', formData);
};

// Pacer & Ambassador
export const sendPacerEmail = async (formData) => {
  return await tryMultipleEndpoints('/api/pacer', formData);
};

// Contact Us
export const sendContactEmail = async (formData) => {
  return await tryMultipleEndpoints('/api/contact', formData);
};
