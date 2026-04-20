import { useEffect, useState } from "react";

function Reviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts/17/comments")
      .then(res => res.json())
      .then(data => setReviews(data));
  }, []);

  return (
    <section className="m-6 p-6 bg-slate-100 dark:bg-gray-800 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-4 dark:text-white">
        Відгуки
      </h2>

      <div className="space-y-3">
        {reviews.map(item => (
          <div
            key={item.id}
            className="p-3 bg-white dark:bg-gray-700 rounded-lg shadow"
          >
            <p className="font-semibold dark:text-white">
              {item.name}
            </p>

            <p className="text-sm text-gray-600 dark:text-gray-300">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reviews;