// src/components/NewsSection.js
function NewsSection() {
  const headlines = [
    "Govt launches rural solar subsidy scheme!",
    "Free mobile health camps next week!",
    "Digital Education centers open in 3 villages!"
  ];

  return (
    <section className="py-10 px-4 bg-white text-center">
      <h2 className="text-2xl font-bold mb-4 text-primary">News & Updates</h2>
      <ul className="space-y-3 text-left max-w-md mx-auto">
        {headlines.map((news, idx) => (
          <li key={idx} className="bg-green-100 px-4 py-2 rounded shadow-sm">
            {news}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default NewsSection;
