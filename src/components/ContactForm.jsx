import { useEffect, useState } from 'react';

function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1); // швидше для тесту

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">

      {/* МОДАЛКА */}
      <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-6 rounded-2xl shadow-2xl w-[90%] max-w-md relative">

        {/* КНОПКА ЗАКРИТИ */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-2 right-3 text-gray-500 hover:text-red-500 text-xl"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-4 text-center">
          Зворотній зв'язок
        </h2>

        <form
          action="https://formspree.io/f/xdayolaj"
          method="POST"
          className="space-y-3"
        >

          <input
            type="text"
            name="name"
            placeholder="Ім’я"
            required
            className="w-full p-2 rounded-md border bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            className="w-full p-2 rounded-md border bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Телефон"
            className="w-full p-2 rounded-md border bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          <textarea
            name="message"
            placeholder="Повідомлення"
            rows="4"
            className="w-full p-2 rounded-md border bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />

          <button
            type="submit"
            className="w-full bg-blue-500 hover:bg-blue-700 text-white py-2 rounded-lg transition"
          >
            Відправити
          </button>

        </form>
      </div>
    </div>
  );
}

export default ContactForm;