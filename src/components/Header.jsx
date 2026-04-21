function Header() {
  return (
    <header className="relative bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white text-center py-14 px-6 shadow-2xl rounded-b-3xl overflow-hidden">

      {/* декоративне світіння */}
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.6),transparent_60%)]"></div>

      {/* контент */}
      <div className="relative z-10">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-wide mb-3">
          Данилооф
        </h1>

        <p className="text-xl md:text-2xl text-slate-300 italic mb-4">
          Студент спеціальності <span className="text-blue-400">"Кібербезпека"</span>
        </p>

        <div className="flex justify-center gap-3 flex-wrap">
          <span className="bg-blue-600 px-4 py-1 rounded-full text-sm shadow-md">
            React
          </span>
          <span className="bg-green-600 px-4 py-1 rounded-full text-sm shadow-md">
            Cybersecurity
          </span>
          <span className="bg-purple-600 px-4 py-1 rounded-full text-sm shadow-md">
            Web Dev
          </span>
        </div>
      </div>

    </header>
  );
}

export default Header;