import coverImage from "../assets/amien-taryamin-IEcqd914qpw-unsplash.jpg";

export default function Home() {
  return (
    <div className="content">
      <div className="cover-image">
        <img src={coverImage} alt="Cover" />
      </div>
      <h1>Home Page</h1>
      <p>Welcome to Digital Taibah.</p>
    </div>
  );
}