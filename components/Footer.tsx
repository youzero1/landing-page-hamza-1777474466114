export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#" className="text-xl font-bold text-gray-900 tracking-tight">
              Acme<span className="text-indigo-600">.</span>
            </a>
            <p className="mt-3 text-sm text-gray-500 leading-relaxed">
              Build beautiful products faster than ever. The complete toolkit for modern teams.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Product</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#features" className="text-sm text-gray-500 hover:text-gray-700">Features</a></li>
              <li><a href="#pricing" className="text-sm text-gray-500 hover:text-gray-700">Pricing</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Changelog</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Docs</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">About</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Blog</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Careers</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Legal</h4>
            <ul className="mt-3 space-y-2">
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Privacy</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Terms</a></li>
              <li><a href="#" className="text-sm text-gray-500 hover:text-gray-700">Cookies</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-100 pt-8 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} Acme Inc. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
