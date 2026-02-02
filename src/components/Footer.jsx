export default function Footer() {
  return (
    <footer>
      <div>
        <a href="https://instagram.com/joeylashphotos" target="_blank" rel="noreferrer">Instagram</a> •
        <a href="https://www.youtube.com/@joeylash" target="_blank" rel="noreferrer">YouTube</a> •
        <a href="mailto:joeylashphotography@gmail.com">Email</a>
      </div>
      <div className="copyright">
        © {new Date().getFullYear()} Joey Lash Photo. All rights reserved.
      </div>
    </footer>
  );
}
