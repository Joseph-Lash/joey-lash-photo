export default function Footer() {
  return (
    <footer>
      <div>
        <a href="https://instagram.com/joeylashphotos" target="_blank" rel="noreferrer">Instagram</a> •
        <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a> •
        <a href="mailto:tcc@tcc.org">Email</a>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} Joey Lash Photo. All rights reserved.
      </div>
    </footer>
  );
}
