function Experience() {
  return (
    <section className="bg-slate-100 dark:bg-gray-800 dark:text-white m-6 p-6 rounded-xl shadow-md hover:scale-105 hover:shadow-xl transition duration-300">
      
      <h2 className="text-3xl font-bold mb-3 text-slate-900 dark:text-white">
        Досвід
      </h2>

      <ul className="list-disc ml-6 space-y-2 text-gray-700 dark:text-gray-300">
        <li>Лабораторні роботи з веб-програмування</li>
        <li>Аналіз веб-запитів у DevTools</li>
        <li>Робота з системою контролю версій Git</li>
      </ul>

    </section>
  );
}

export default Experience;