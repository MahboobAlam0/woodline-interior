// import api from './api';

export const contactService = {
  submitInquiry: async (data) => {
    // return api.post('/contact', data);
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("Inquiry Submitted:", data);
            resolve({ success: true, message: "Thank you for reaching out. We will contact you shortly." });
        }, 1200);
    });
  }
};
