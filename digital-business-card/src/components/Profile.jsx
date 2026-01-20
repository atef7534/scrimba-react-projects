import profile from "../assets/profile.png";
export default function Profile() {
  return (
    <header>
      <div className="img-container">
        <img src={profile} alt="Profile Image" className="prof" />
      </div>
    </header>
  );
}
