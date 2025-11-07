import React, { useState } from "react";
import vecLeft from "../assets/FooterVec1.png";
import vecRight from "../assets/FooterVec2.png";

const ContactMe = () => {
  const [data, setData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [message, setMessage] = useState("");

  const handleInput = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Basic validation
    if (!data.name || !data.email || !data.message) {
      setMessage("Please fill all required fields.");
      return;
    }

    // ✅ Fixed regex
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      const response = await fetch(
        "https://vernanbackend.ezlab.in/api/contact-us/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }
      );

      const result = await response.json();
      console.log("Backend Response:", result); // 🔍 Debugging line

      if (response.ok) {
        setMessage("Form submitted successfully!");
        alert("Form Submitted Successfully");
        setData({ name: "", email: "", phone: "", message: "" });
      } else {
        setMessage(result.error || "Something went wrong. Try again!");
      }
    } catch (error) {
      console.error("Network Error:", error);
      setMessage("Network error, please check your connection.");
    }
  };

  return (
    <div className="relative">
      <img src={vecLeft} alt="decor-left" className="absolute bottom-0 left-0 z-[-1]" />
      <img src={vecRight} alt="decor-right" className="absolute right-0 top-0 z-[-1]" />

      <section
        id="contact"
        className="min-h-screen bg-[#fdd0c14e] flex flex-col md:flex-row md:justify-evenly md:items-center px-6 md:px-16 py-12"
      >
        <div className="text-center md:w-1/3 text-xl font-serif">
          Whether you have an idea, a question, or simply want to explore how V
          can work together, V’re just a message away.
          <br />
          "Let’s catch up over coffee."
          <br />
          Great stories always begin with a good conversation.
        </div>

        <div className="flex flex-col justify-center items-center gap-2">
          <div className="text-3xl font-semibold pt-8">Join The Story</div>
          <div className="text-sm">
            Ready to bring your vision to life? Let's talk.
          </div>

          <form
            onSubmit={handleSubmit}
            className="bg-transparent p-8 rounded-xl w-full max-w-lg space-y-5"
          >
            <input
              type="text"
              name="name"
              placeholder="Your name"
              value={data.name}
              onChange={handleInput}
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e65c3c]"
            />
            <input
              type="email"
              name="email"
              placeholder="Your email"
              value={data.email}
              onChange={handleInput}
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e65c3c]"
            />
            <input
              type="text"
              name="phone"
              placeholder="Phone"
              value={data.phone}
              onChange={handleInput}
              className="w-full border p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-[#e65c3c]"
            />
            <textarea
              name="message"
              placeholder="Your message"
              value={data.message}
              onChange={handleInput}
              className="w-full border p-3 rounded-md h-32 focus:outline-none focus:ring-2 focus:ring-[#e65c3c]"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-[#e65c3c] text-white py-3 rounded-full hover:bg-[#d94b2b] transition"
            >
              Submit
            </button>

            {/* ✅ Uncomment this for feedback */}
            {message && (
              <p className="text-center text-gray-700 mt-3 text-xl">{message}</p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
};

export default ContactMe;
