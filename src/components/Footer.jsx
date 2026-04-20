import { useEffect, useState } from 'react';
function Footer() {
  const [info, setInfo] = useState({});
  useEffect(() => {
  const data = {
    userAgent: navigator.userAgent,
    platform: navigator.platform
  };

  localStorage.setItem('systemInfo', JSON.stringify(data));

  const saved = JSON.parse(localStorage.getItem('systemInfo'));
  setInfo(saved);
}, []);
  return (
    <><footer className="bg-slate-800 text-white text-center p-6 mt-6 rounded-t-3xl shadow-inner">
      <p className="font-serif">© 2026 Данило</p>
      <p>GitHub: <a href="https://github.com/" className="text-red-400 hover:text-red-600">github.com</a></p>
    </footer><p>{info?.userAgent}</p><p>{info?.platform}</p></>
  );
}

export default Footer;