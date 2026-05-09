export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white font-bold text-xl">Élume</p>
          <p className="text-sm">© 2026 Élume. Built by Alina Gordiy</p>
          <a href="https://github.com/alinagordiy" target="_blank" rel="noopener noreferrer"
            className="text-sm hover:text-white transition-colors">GitHub →</a>
        </div>
      </div>
    </footer>
  );
}