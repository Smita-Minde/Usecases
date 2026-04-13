'use client';

import { useState } from 'react';
import { X } from 'lucide-react';

export default function FormModal({ open, setOpen, formType }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    setOpen(false);
    // Reset form
    setFormData({
      name: '',
      email: '',
      company: '',
      phone: '',
      message: ''
    });
  };

  const getTitle = () => {
    switch (formType) {
      case 'Book a Demo':
        return 'Book a Demo';
      case 'Talk to Expert':
        return 'Talk to an Expert';
      default:
        return 'General Enquiry';
    }
  };

  const getDescription = () => {
    switch (formType) {
      case 'Book a Demo':
        return 'Schedule a personalized demo to see MST blockchain in action for your use case.';
      case 'Talk to Expert':
        return 'Connect with our technical experts to discuss your specific requirements.';
      default:
        return 'Get in touch with us for any questions or inquiries about MST blockchain.';
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="relative mx-4 w-full max-w-md rounded-2xl border border-white/10 bg-white p-6 shadow-2xl">
        {/* Close button */}
        <button
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 text-black/50 hover:text-black transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-black">{getTitle()}</h2>
          <p className="mt-2 text-sm text-black/70">{getDescription()}</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-black/80">
              Full Name *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 text-black placeholder-black/50 focus:border-[#ff2d2d] focus:outline-none focus:ring-1 focus:ring-[#ff2d2d]"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-black/80">
              Email Address *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 text-black placeholder-black/50 focus:border-[#ff2d2d] focus:outline-none focus:ring-1 focus:ring-[#ff2d2d]"
              placeholder="Enter your email address"
            />
          </div>

          <div>
            <label htmlFor="company" className="block text-sm font-medium text-black/80">
              Company/Organization
            </label>
            <input
              type="text"
              id="company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 text-black placeholder-black/50 focus:border-[#ff2d2d] focus:outline-none focus:ring-1 focus:ring-[#ff2d2d]"
              placeholder="Enter your company name"
            />
          </div>

          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-black/80">
              Phone Number
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 text-black placeholder-black/50 focus:border-[#ff2d2d] focus:outline-none focus:ring-1 focus:ring-[#ff2d2d]"
              placeholder="Enter your phone number"
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-sm font-medium text-black/80">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              className="mt-1 block w-full rounded-lg border border-black/20 px-3 py-2 text-black placeholder-black/50 focus:border-[#ff2d2d] focus:outline-none focus:ring-1 focus:ring-[#ff2d2d]"
              placeholder="Tell us more about your requirements..."
            />
          </div>

          {/* Submit button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-[#ff2d2d] px-4 py-2 text-white font-semibold hover:bg-[#e02525] transition-colors focus:outline-none focus:ring-2 focus:ring-[#ff2d2d] focus:ring-offset-2"
          >
            {formType === 'Book a Demo' ? 'Schedule Demo' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}