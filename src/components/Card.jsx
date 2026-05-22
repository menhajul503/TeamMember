import "../Card.css";


function Card({ user }) {
  return (
    <div className="card">
      <div className="card-header">
        <img
          src={user.image}
          alt="profile"
        />
      </div>

      <div className="card-body">
        <h2>{user.name}</h2>
        <p className="role">{user.role}</p>
        <p className="desc">
          {user.description}
        </p>

        <div className="skills">
          {user.skills.map((skill, index) => (
            <span key={index}>{skill}</span>
          ))}
        </div>

        <button className="btn">View Profile</button>
      </div>
    </div>
  );
}
export default Card;