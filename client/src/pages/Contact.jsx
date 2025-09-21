import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';

const Contact = () => {
  const { axios } = useAppContext();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error('Please fill all fields');
      return;
    }

    setLoading(true);
    try {
      // Example API call, change endpoint as needed
      const { data } = await axios.post('http://localhost:4001/api/contact', { name, email, message });
      if (data.success) {
        toast.success('Message sent successfully!');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
    setLoading(false);
  };

  return (
    <div className="flex flex-col md:flex-row justify-between md:gap-12 p-4 md:p-16 bg-gray-50 min-h-screen">
      {/* Contact Info */}
      <div className="flex-1 mb-8 md:mb-0">
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Contact Us</h2>
        <p className="text-gray-700 mb-6">
          Have any questions or want to get involved? Fill out the form or reach out to us directly.
        </p>

        <div className="space-y-4 text-gray-700">
          <p><span className="font-medium text-primary">Address:</span> 123 Street, City, Country</p>
          <p><span className="font-medium text-primary">Email:</span> contact@yourdomain.com</p>
          <p><span className="font-medium text-primary">Phone:</span> +123 456 7890</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="flex-1">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 md:p-10 rounded-xl shadow-md flex flex-col gap-5"
        >
          <input
            type="text"
            placeholder="Your Name"
            className="outline-none border border-gray-300 rounded-md px-4 py-2 focus:border-primary"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            className="outline-none border border-gray-300 rounded-md px-4 py-2 focus:border-primary"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            rows={5}
            className="outline-none border border-gray-300 rounded-md px-4 py-2 resize-none focus:border-primary"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-white font-medium px-6 py-2.5 rounded-md hover:opacity-90 transition duration-200"
          >
            {loading ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
