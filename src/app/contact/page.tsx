export default function Contact() {
  return (
    <section className="space-y-6 text-center">
      <h1 className="text-3xl font-bold">Contact Me</h1>
      <p className="text-gray-600">Feel free to reach out for collaboration or queries.</p>
      <form className="max-w-md mx-auto space-y-4">
        <input type="text" placeholder="Your Name" className="w-full border px-4 py-2 rounded-lg" />
        <input type="email" placeholder="Your Email" className="w-full border px-4 py-2 rounded-lg" />
        <textarea placeholder="Your Message" className="w-full border px-4 py-2 rounded-lg"></textarea>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg">Send</button>
      </form>
    </section>
  );
}
