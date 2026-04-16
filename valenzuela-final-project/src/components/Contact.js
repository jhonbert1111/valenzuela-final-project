import React from 'react';

const Contact = () => {
  return (
    <div className="p-5 text-center">
      <h2 className="text-xl font-bold text-orange-600">Contact</h2>

      <p>Email: jhonbertvalenzuela11@gmail.com</p>
      <p>Phone: 09123456789</p>

      <button 
        className="bg-orange-500 text-white px-4 py-2 mt-3"
        onClick={() => alert("Thanks for reaching out!")}
      >
        Click Me
      </button>
    </div>
  );
};

export default Contact;