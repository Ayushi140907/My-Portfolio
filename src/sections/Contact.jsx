import { useState, useCallback, useRef } from "react";
import Alert from "../components/Alert";
import { Particles } from "../components/Particles";

const INITIAL_FORM = {
  name: "",
  email: "",
  message: "",
};

const Contact = () => {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState("success");
  const [alertMessage, setAlertMessage] = useState("");

  const timerRef = useRef(null);

  const handleChange = useCallback((e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const showAlertMessage = useCallback((type, message) => {
    setAlertType(type);
    setAlertMessage(message);
    setShowAlert(true);

    clearTimeout(timerRef.current);

    timerRef.current = setTimeout(() => {
      setShowAlert(false);
    }, 5000);
  }, []);

  const handleSubmit = useCallback(
    (e) => {
      e.preventDefault();

      setIsLoading(true);

      try {
        const subject = `Portfolio Contact from ${formData.name}`;

        const body = `
Name : ${formData.name}

Email : ${formData.email}

Message :

${formData.message}
`;

        window.location.href = `mailto:pihu.work4@gmail.com?subject=${encodeURIComponent(
          subject
        )}&body=${encodeURIComponent(body)}`;

        setFormData(INITIAL_FORM);

        showAlertMessage(
          "success",
          "Opening your email application..."
        );
      } catch (error) {
        console.log(error);

        showAlertMessage(
          "danger",
          "Something went wrong. Please try again."
        );
      } finally {
        setIsLoading(false);
      }
    },
    [formData, showAlertMessage]
  );

  return (
    <section
      id="contact"
      className="w-full max-w-[1400px] mx-auto px-4 md:px-8 xl:px-16 relative flex items-center c-space section-spacing"
    >
      <Particles
        className="absolute inset-0 -z-50"
        quantity={120}
        ease={80}
        color="#ec4899"
        refresh
      />

      {showAlert && (
        <Alert
          type={alertType}
          text={alertMessage}
        />
      )}

      <div className="flex flex-col items-center justify-center max-w-md p-6 mx-auto rounded-2xl border border-pink-500/20 bg-primary">

        <div className="flex flex-col gap-5 mb-10">

          <h2 className="text-heading">
            Let's Connect 💖
          </h2>

          <p className="text-neutral-400 leading-7">

            I'm always excited to connect with amazing people,
            collaborate on innovative projects and explore new
            opportunities.

            <br />
            <br />

            Whether it's an internship, freelance project,
            collaboration or full-time opportunity —
            feel free to reach out anytime.

          </p>

        </div>

        <form
          className="w-full"
          onSubmit={handleSubmit}
        >

          {/* Name */}

          <div className="mb-5">

            <label className="field-label">
              Full Name
            </label>

            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              className="field-input field-input-focus"
              value={formData.name}
              onChange={handleChange}
              required
            />

          </div>

          {/* Email */}

          <div className="mb-5">

            <label className="field-label">
              Email Address
            </label>

            <input
              name="email"
              type="email"
              placeholder="example@gmail.com"
              className="field-input field-input-focus"
              value={formData.email}
              onChange={handleChange}
              required
            />

          </div>

          {/* Message */}

          <div className="mb-5">

            <label className="field-label">
              Message
            </label>

            <textarea
              rows={5}
              name="message"
              placeholder="Write your message..."
              className="field-input field-input-focus"
              value={formData.message}
              onChange={handleChange}
              required
            />

          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 hover:scale-[1.02] transition-all duration-300 text-white font-semibold"
          >
            {isLoading ? "Sending..." : "Send Message 💌"}
          </button>

        </form>

        {/* Contact Details */}

        <div className="mt-8 text-center space-y-2">

          <p className="text-pink-400 font-semibold">
            📧 pihu.work4@gmail.com
          </p>

          <p className="text-neutral-400">
            📞 +91 9508695347
          </p>

          <p className="text-neutral-400">
            📍 Muzaffarpur, Bihar
          </p>

        </div>

      </div>

    </section>
  );
};

export default Contact;