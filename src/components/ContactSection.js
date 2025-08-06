// src/components/ContactSection.js
function ContactSection() {
  return (
    <section className="py-12 bg-green-50 text-center px-4">
      <h2 className="text-2xl font-bold text-primary mb-6">Contact Us</h2>
      <p className="mb-2">Address: Maisammaguda, Hyderabad, Telangana</p>
      <p className="mb-4">Helpline: +91 903254000</p>
      <form className="max-w-md mx-auto bg-white shadow-lg p-6 rounded-lg">
        <input className="w-full border mb-4 px-4 py-2 rounded" placeholder="Your Name" />
        <textarea className="w-full border mb-4 px-4 py-2 rounded" placeholder="Your Message"></textarea>
        <button className="bg-primary text-white px-6 py-2 rounded hover:bg-green-700">Send</button>
      </form>
    </section>
  );
}

export default ContactSection;
