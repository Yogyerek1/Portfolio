import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/contact`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...formData }),
        },
      );
      console.log("Response status from API:", response.status);
      const data = await response.json();
      console.log("Data received from API:", data);

      if (response.ok && data.success) {
        setStatus(data.message);
        setFormData({ name: "", email: "", message: "" });
      } else {
        if (data.errors) {
          const errorMessages = Object.values(data.errors);
          setStatus(`${errorMessages[0]}`);
        } else {
          setStatus(`${data.message || "Something went wrong."}`);
        }
      }
    } catch (error) {
      setStatus("Network error. Please try again!");
    }
  };

  return (
    <div className="pt-5 pb-10 flex flex-col items-center">
      <h1 className="text-3xl text-center md:text-4xl lg:text-5xl font-bold text-slate-50 tracking-tight mb-3">
        Contact With Me
      </h1>

      <p className="text-center text-[#6e84a3] text-sm md:text-base mb-6 max-w-xl px-4">
        After submitting your message, we'll continue the conversation via
        email.
      </p>

      <div className="flex justify-center my-6 w-full">
        <hr className="w-3/12 h-[1px] border-0 bg-gradient-to-r from-transparent via-[#60a5fa]/55 to-transparent" />
      </div>

      <div className="w-full max-w-2xl px-6">
        <form
          onSubmit={handleSubmit}
          className="bg-[#081630]/56 backdrop-blur-md p-8 rounded-lg border border-[#7da9ff]/15 shadow-[inset_0_1px_0_rgba(191,219,254,0.09)] hover:border-[#60a5fa]/42 hover:shadow-[0_16px_40px_-12px_rgba(2,6,23,0.9),0_0_0_1px_rgba(96,165,250,0.34)] transition-all duration-300"
        >
          {/* Name */}
          <div className="mb-6">
            <label
              htmlFor="name"
              className="block text-slate-300 font-semibold mb-2"
            >
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#030917]/75 text-slate-100 placeholder:text-[#4e6484] border border-[#93c5fd]/20 rounded-lg focus:outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.24)] transition-all duration-300"
              placeholder="Your name"
              required
            />
          </div>

          {/* Email */}
          <div className="mb-6">
            <label
              htmlFor="email"
              className="block text-slate-300 font-semibold mb-2"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#030917]/75 text-slate-100 placeholder:text-[#4e6484] border border-[#93c5fd]/20 rounded-lg focus:outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.24)] transition-all duration-300"
              placeholder="your.email@example.com"
              required
            />
          </div>

          {/* Message */}
          <div className="mb-6">
            <label
              htmlFor="message"
              className="block text-slate-300 font-semibold mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-[#030917]/75 text-slate-100 placeholder:text-[#4e6484] border border-[#93c5fd]/20 rounded-lg focus:outline-none focus:border-[#2563eb] focus:shadow-[0_0_0_3px_rgba(59,130,246,0.24)] transition-all duration-300 resize-none"
              placeholder="Your message..."
              required
            />
          </div>

          {/* Status Message */}
          {status && (
            <p
              className={`mb-4 text-center ${
                status.includes("Thank you") || status.includes("sent") || status.includes("Sending") 
                  ? "text-green-400" 
                  : "text-red-400"
              }`}
            >
              {status}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full px-6 py-3 bg-[#2563eb] text-white font-bold rounded-lg hover:bg-[#1d4ed8] hover:shadow-[0_0_26px_rgba(59,130,246,0.4)] transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
