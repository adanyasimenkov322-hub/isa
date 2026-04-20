import { useEffect, useState } from 'react';
import Header from './components/Header';
import Education from './components/Education';
import Experience from './components/Experience';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hour = new Date().getHours();

    if (hour >= 7 && hour < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  return (
    <div className={theme === 'dark'
      ? 'bg-black text-white min-h-screen'
      : 'bg-white text-black min-h-screen'}>

      <Header />

      <div className="flex justify-end p-4">
  <button
    onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
    className="bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-md transition"
  >
    Змінити тему
  </button>
</div>

      <Education />
      <Experience />
      <Reviews />
      <Footer />
      <ContactForm />

    </div>
  );
}

export default App;