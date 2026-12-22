export default function Footer({ name }) {
  return (
    <footer className="footer">
      <div className="container">
        <p>© {new Date().getFullYear()} {name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
