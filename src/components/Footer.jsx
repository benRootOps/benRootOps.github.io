import profile from "../data/profile.json";
import "./Footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <p>
          Compiled with <span className="heart">♥</span> and a lot of coffee — {profile.name} ©{" "}
          {new Date().getFullYear()} · {profile.location}
        </p>
      </div>
    </footer>
  );
}
