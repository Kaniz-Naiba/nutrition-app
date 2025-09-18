export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-700 text-center py-6 border-t">
      <p className="text-sm">
        © {new Date().getFullYear()} NIWA - Nutrition Information Web App. All rights reserved.
      </p>
    </footer>
  );
}
